from flask import request, session, redirect, url_for
from database import cursor

def login_user():

    email = request.form.get("email")
    password = request.form.get("password")

    cursor.execute(
        "SELECT * FROM users WHERE email=%s AND password=%s",
        (email, password)
    )
    user = cursor.fetchone()

    if user:
        # ✅ REQUIRED: store user_id
        session["user_id"] = user[0]

        # optional
        session["user"] = user[1]
        session["email"] = user[2]

        session.permanent = True   # 🔥 IMPORTANT (helps session persist)

        return redirect(url_for("index"))

    return "Invalid email or password"