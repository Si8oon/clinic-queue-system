from flask import Blueprint, request, jsonify
from app import db
from app.models import User
from flask_jwt_extended import create_access_token

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    if User.query.filter_by(email=data['email']).first():
        return jsonify({"error": "Email already exists"}), 400
    if User.query.filter_by(index_number=data['index_number']).first():
        return jsonify({"error": "Index Number already exists"}), 400
        
    new_user = User(
        name=data['name'], 
        index_number=data['index_number'], 
        email=data['email'],
        phone=data.get('phone', '')
    )
    new_user.set_password(data['password'])
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"message": "User created successfully"}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(index_number=data['index_number']).first()
    if user and user.check_password(data['password']):
        token = create_access_token(identity=str(user.id))
        return jsonify({
            "token": token, 
            "role": user.role,
            "message": "Login successful"
        }), 200
    return jsonify({"error": "Invalid Index Number or password"}), 401