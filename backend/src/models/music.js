const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('music', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    artist: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    file_url: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'music',
    schema: 'public',
    timestamps: true,
    underscored: true, // FIX: Use snake_case
    indexes: [
      {
        name: "music_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};