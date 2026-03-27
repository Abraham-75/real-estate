from flask import request, redirect, url_for
from database import db, cursor

def register_user():

    name = request.form["name"]
    email = request.form["email"]
    phone = request.form["phoneNo"]
    password = request.form["password"]

    # Check if user already exists
    cursor.execute("SELECT * FROM users WHERE email=%s", (email,))
    existing_user = cursor.fetchone()

    if existing_user:
        return "User already exists!"

    # Insert new user
    sql = "INSERT INTO users (name, email, phoneNo, password) VALUES (%s,%s,%s,%s)"
    values = (name, email, phone, password)

    cursor.execute(sql, values)
    db.commit()

    return redirect(url_for("login"))
