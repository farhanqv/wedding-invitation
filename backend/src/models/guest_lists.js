const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('guest_lists', {
    guest_id: {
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
    name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    guest_group: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    invitation_status: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: 'pending'
    },
    rsvp_status: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: 'pending'
    },
    plus_one_allowed: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    },
    plus_one_count: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    invitation_sent_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    invitation_opened_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    rsvp_responded_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'guest_lists',
    schema: 'public',
    timestamps: true,  // Enable timestamps
    underscored: true,
    indexes: [
      {
        name: "guestlist_pkey",
        unique: true,
        fields: [{ name: "guest_id" }]
      }
    ]
  });
};
