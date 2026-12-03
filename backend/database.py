
import os
import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv

load_dotenv()


def get_db_connection():
    """Connect to BANAFIBRE MySQL database."""

    try:
        connection = mysql.connector.connect(
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", ""),
            database=os.getenv("DB_NAME", "banafibre"),
            port=int(os.getenv("DB_PORT", "3306")),
            autocommit=False
        )

        if connection.is_connected():
            return connection

    except Error as error:
        print("MySQL Connection Error:", error)

    return None


def initialize_database():
    """Create homepage settings table and default setting."""

    connection = get_db_connection()

    if connection is None:
        print("Database connection failed.")
        return False

    cursor = None

    try:
        cursor = connection.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS homepage_settings (
                id INT PRIMARY KEY,
                hero_banner_enabled BOOLEAN NOT NULL DEFAULT TRUE,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP
            )
        """)

        cursor.execute("""
            INSERT INTO homepage_settings
            (id, hero_banner_enabled)
            VALUES (1, TRUE)
            ON DUPLICATE KEY UPDATE id = id
        """)

        connection.commit()

        print("Homepage settings initialized successfully.")
        return True

    except Error as error:
        connection.rollback()
        print("Database Initialization Error:", error)
        return False

    finally:
        if cursor:
            cursor.close()
        connection.close()
