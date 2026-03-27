import mysql.connector

db = mysql.connector.connect(
    host="127.0.0.1",
    user="root",
    password="41757575",
    database="propertylisting"
)

cursor = db.cursor()
