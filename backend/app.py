
import os
import jwt  # type: ignore[import-not-found]

from datetime import datetime, timezone
from functools import wraps
from typing import cast

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from mysql.connector import Error

from database import get_db_connection, initialize_database


load_dotenv()

app = Flask(__name__)

# Frontend URL
frontend_url = os.getenv(
    "FRONTEND_URL",
    "http://localhost:3000"
)

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [frontend_url]
        }
    }
)

# JWT secret must match the existing admin login system.
JWT_SECRET = os.getenv("JWT_SECRET")

if not JWT_SECRET:
    raise RuntimeError("JWT_SECRET is missing from .env")


# --------------------------------
# ADMIN JWT AUTHENTICATION
# --------------------------------

def admin_required(function):

    @wraps(function)
    def decorated(*args, **kwargs):

        auth_header = request.headers.get("Authorization")

        if not auth_header or not auth_header.startswith("Bearer "):
            return jsonify({
                "success": False,
                "message": "Authorization token required"
            }), 401

        token = auth_header.split(" ", 1)[1]

        try:
            payload = jwt.decode(
                token,
                JWT_SECRET,
                algorithms=["HS256"]
            )

            # Only admin users can update settings.
            role = payload.get("role", "")

            if role.lower() != "admin":
                return jsonify({
                    "success": False,
                    "message": "Admin permission required"
                }), 403

        except jwt.ExpiredSignatureError:
            return jsonify({
                "success": False,
                "message": "Session expired. Please login again."
            }), 401

        except jwt.InvalidTokenError:
            return jsonify({
                "success": False,
                "message": "Invalid authentication token"
            }), 401

        return function(*args, **kwargs)

    return decorated


# --------------------------------
# HOME / HEALTH CHECK
# --------------------------------

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "success": True,
        "message": "BANAFIBRE Flask API is running"
    })


# --------------------------------
# PUBLIC HERO BANNER STATUS API
# --------------------------------

@app.route("/api/hero-banner/status", methods=["GET"])
def get_hero_banner_status():

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "success": False,
            "message": "Database connection failed"
        }), 503

    cursor = None

    try:
        cursor = connection.cursor(dictionary=True)

        cursor.execute("""
            SELECT hero_banner_enabled
            FROM homepage_settings
            WHERE id = 1
        """)

        result = cursor.fetchone()

        if not result:
            return jsonify({
                "success": False,
                "message": "Hero banner settings not found"
            }), 404

        return jsonify({
            "success": True,
            "enabled": bool(cast(dict[str, object], result)["hero_banner_enabled"])
        }), 200

    except Error as error:
        print("Hero Status Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to retrieve banner status"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# --------------------------------
# ADMIN UPDATE HERO BANNER API
# --------------------------------

@app.route("/api/admin/hero-banner", methods=["PUT"])
@admin_required
def update_hero_banner():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Invalid request data"
        }), 400

    enabled = data.get("enabled")

    if not isinstance(enabled, bool):
        return jsonify({
            "success": False,
            "message": "enabled must be true or false"
        }), 400

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "success": False,
            "message": "Database connection failed"
        }), 503

    cursor = None

    try:
        cursor = connection.cursor()

        cursor.execute("""
            UPDATE homepage_settings
            SET hero_banner_enabled = %s
            WHERE id = 1
        """, (enabled,))

        if cursor.rowcount == 0:
            cursor.execute("""
                INSERT INTO homepage_settings
                (id, hero_banner_enabled)
                VALUES (1, %s)
                ON DUPLICATE KEY UPDATE
                hero_banner_enabled = VALUES(hero_banner_enabled)
            """, (enabled,))

        connection.commit()

        return jsonify({
            "success": True,
            "message": (
                "Hero banner enabled successfully"
                if enabled
                else "Hero banner disabled successfully"
            ),
            "enabled": enabled
        }), 200

    except Error as error:
        connection.rollback()
        print("Hero Update Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to update hero banner"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# --------------------------------
# START FLASK SERVER
# --------------------------------

if __name__ == "__main__":

    print("Initializing BANAFIBRE database...")

    initialize_database()

    print("Starting BANAFIBRE Flask API...")

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
