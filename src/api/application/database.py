from mssql_python import connect

# configurações de acesso ao banco
# hard coded por não ser crítico

CONNECTION_STRING = (
    "Server=sql.bsite.net\MSSQL2016;"
    "Database=devoliveira_;"
    "UID=devoliveira_;"
    "PWD=03092022@Lg;"
    "Encrypt=yes;"
    "TrustServerCertificate=yes;"

)


def get_db():
    connection = connect(CONNECTION_STRING)

    try:
        yield connection
    finally:
        connection.close()