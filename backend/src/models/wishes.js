const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('wishes', {
    wish_id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    invitation_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'invitations',
        key: 'invitation_id'
      }
    },
    sender_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    sender_email: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    is_approved: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true
    },
    is_featured: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    }
  }, {
    sequelize,
    tableName: 'wishes',
    schema: 'public',
    timestamps: true,  // Enable timestamps
    underscored: true,
    indexes: [
      {
        name: "wishes_pkey",
        unique: true,
        fields: [{ name: "wish_id" }]
      }
    ]
  });
};
