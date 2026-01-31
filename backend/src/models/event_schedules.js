const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('event_schedules', {
    event_id: {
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
    event_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    location: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    event_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    start_time: {
      type: DataTypes.TIME,
      allowNull: true
    },
    end_time: {
      type: DataTypes.TIME,
      allowNull: true
    },
    timezone: {
      type: DataTypes.STRING(10),
      allowNull: true,
      defaultValue: 'GMT+7'
    },
    navigation_map_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    order_number: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    }
  }, {
    sequelize,
    tableName: 'event_schedules',
    schema: 'public',
    timestamps: true,  // Enable timestamps
    underscored: true,
    indexes: [
      {
        name: "event_schedule_pkey",
        unique: true,
        fields: [{ name: "event_id" }]
      }
    ]
  });
};
