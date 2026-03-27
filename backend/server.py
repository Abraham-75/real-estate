from flask import Flask, render_template, request, session, redirect
from auth.login import login_user
from auth.register import register_user

app = Flask(
    __name__,
    template_folder="../frontend/templates",
    static_folder="../frontend/static"
)

app.secret_key = "secretkey"


# =========================
# HOME
# =========================
@app.route("/")
def index():
    return render_template("index.html")


# =========================
# LOGIN
# =========================
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        return login_user()
    return render_template("login.html")


# =========================
# REGISTER
# =========================
@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        return register_user()
    return render_template("register.html")


# =========================
# LIST PROPERTY
# =========================
@app.route("/list-property", methods=["GET", "POST"])
def list_property():

    if not session.get("user"):
        return redirect("/login")

    if request.method == "POST":
        title = request.form["title"]
        location = request.form["location"]
        price = request.form["price"]
        description = request.form["description"]

        from database import cursor, connection

        cursor.execute("""
            INSERT INTO properties (title, location, price, description)
            VALUES (%s, %s, %s, %s)
        """, (title, location, price, description))

        connection.commit()

        return "Property Saved Successfully"

    return render_template("properties.html")

# =========================
# LOGOUT
# =========================
@app.route("/logout")
def logout():
    session.clear()
    return redirect("/")


if __name__ == "__main__":
    app.run(debug=True)