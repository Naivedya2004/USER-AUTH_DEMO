from flask import Flask, request, jsonify
from flask_jwt_extended import (
    JWTManager, create_access_token , create_refresh_token,
    jwt_required, get_jwt_identity, set_refresh_cookies, unset_jwt_cookies
)
from flask_cors import CORS
import bcrypt

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = 'super-secret-key'
app.config['JWT_TOKEN_LOCATION;'] = ['headers', 'cookies']
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = 900
app.config['JWT_REFRESH_TOKEN_EXPIRES']= 604800
app.config['JWT_COOKIE_SECURE'] = False
app.config['JWT_COOKIE_SAMESITE'] = 'Lax'
app.config['JWT_COOKIE_CSRF_PROTECT'] = True
CORS(app, supports_credentials=True)

jwt = JWTManager(app)
users = {}

@app.route('/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get['username']
    password = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
    users[username] = password
    return jsonify({'msg': 'User registered successfully'}), 200

@app.route('/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data['pasword'].encode('utf-8')
    user_pw = users.get(username)
    if not user_pw or not bcrypt.checkpw(password, user_pw):
        return jsonify({'msg' : 'Bad creds'}), 401
    access_token = create_access_token(identity = username)
    refresh_token = create_refresh_token(identity = username)
    resp = jsonify({'access_token': access_token})
    set_refresh_cookies(resp, refresh_token)
    return resp

@app.route('/auth/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    identity = get_jwt_identity()
    access_token = create_access_token(identity=identity)
    refresh_token = create_refresh_token(identity=identity)
    resp = jsonify({'access_token': access_token})
    set_refresh_cookies(resp, refresh_token)
    return resp

@app.route('/auth/logout', methods=['POST'])
def logout():
    resp = jsonify({'msg': 'logout successful'})
    unset_jwt_cookies(resp)
    return resp

@app.route('/me', methods=['GET'])
@jwt_required()
def me():
    identity = get_jwt_identity()
    return jsonify({'username': identity}), 200

if __name__ == '__main__':
    app.run(debug=True)
    