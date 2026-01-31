const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('users', {
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: "users_username_key"
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: "users_email_key"
    },
    password_hash: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    role: {
      type: DataTypes.STRING(20),
      allowNull: true,
      defaultValue: "user"
    },
    invitation_quota: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1
    },
    paid_type: {
      type: DataTypes.STRING(20),
      allowNull: true,
      defaultValue: "free"
    }
  }, {
    sequelize,
    tableName: 'users',
    schema: 'public',
    timestamps: true,
    underscored: true, // FIX: Use snake_case (created_at, updated_at)
    indexes: [
      {
        name: "unique_email",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "unique_username",
        unique: true,
        fields: [
          { name: "username" },
        ]
      },
      {
        name: "users_email_key",
        unique: true,
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "users_pkey",
        unique: true,
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "users_username_key",
        unique: true,
        fields: [
          { name: "username" },
        ]
      },
    ]
  });
};