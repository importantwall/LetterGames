from mssql_python import connect

from application.config import get_database_connection_string


def get_db():
    connection = connect(get_database_connection_string())

    try:
        yield connection
    finally:
        connection.close()
