const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('gallery', {
    id: {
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
    image_url: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    caption: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    order_number: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'gallery',
    schema: 'public',
    timestamps: true,
    underscored: true, // FIX: Use snake_case
    indexes: [
      {
        name: "gallery_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};