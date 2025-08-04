const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    trim: true
  },
  category: {
    type: DataTypes.ENUM('Luxury', 'Sport', 'Casual', 'Smart', 'Unisex Watch', "Men's Watch"),
    allowNull: false
  },
  style: {
    type: DataTypes.STRING,
    allowNull: false
  },
  color: {
    type: DataTypes.STRING,
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  caseSize: {
    type: DataTypes.STRING,
    field: 'case_size'
  },
  caseMaterial: {
    type: DataTypes.STRING,
    field: 'case_material'
  },
  caseShape: {
    type: DataTypes.STRING,
    field: 'case_shape'
  },
  caseBack: {
    type: DataTypes.STRING,
    field: 'case_back'
  },
  bandMaterial: {
    type: DataTypes.STRING,
    field: 'band_material'
  },
  bandType: {
    type: DataTypes.STRING,
    field: 'band_type'
  },
  bandColor: {
    type: DataTypes.STRING,
    field: 'band_color'
  },
  bandClasp: {
    type: DataTypes.STRING,
    field: 'band_clasp'
  },
  inStock: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'in_stock'
  }
}, {
  timestamps: true,
  getterMethods: {
    case() {
      return {
        size: this.caseSize,
        material: this.caseMaterial,
        shape: this.caseShape,
        back: this.caseBack
      };
    },
    band() {
      return {
        material: this.bandMaterial,
        type: this.bandType,
        color: this.bandColor,
        clasp: this.bandClasp
      };
    }
  },
  setterMethods: {
    case(value) {
      if (value) {
        this.caseSize = value.size;
        this.caseMaterial = value.material;
        this.caseShape = value.shape;
        this.caseBack = value.back;
      }
    },
    band(value) {
      if (value) {
        this.bandMaterial = value.material;
        this.bandType = value.type;
        this.bandColor = value.color;
        this.bandClasp = value.clasp;
      }
    }
  }
});

module.exports = Product; 