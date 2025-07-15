import psycopg2

class DBManger:
    def __init__(this, database="postgres", user="postgres", password="mypassword", host="localhost", port=5432):
        connection = psycopg2.connect(database=database, user=user, password=password, host=host, port=port)
        this.cursor = connection.cursor()

    def execute_sql(this, sql_context):
        this.cursor.execute(sql_context)
        record = this.cursor.fetchall()

        return record

    