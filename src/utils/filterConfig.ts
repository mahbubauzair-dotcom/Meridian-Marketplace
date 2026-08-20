import { CategoryId } from '../types';

export interface CategoryFilterConfig {
  key: string;
  label: string;
  type: 'select' | 'checkbox_group' | 'range_slider' | 'radio';
  options: string[];
}

export const CATEGORY_FILTERS: Record<CategoryId, CategoryFilterConfig[]> = {
  motors: [
    {
      key: 'Make',
      label: 'Vehicle Make / Brand',
      type: 'checkbox_group',
      options: ['Toyota', 'Porsche', 'BMW', 'Mercedes-Benz', 'Audi', 'Yamaha', 'Honda', 'Tesla', 'Land Rover'],
    },
    {
      key: 'Fuel Type',
      label: 'Fuel & Drivetrain',
      type: 'checkbox_group',
      options: ['Petrol', 'Hi-Octane Petrol', 'Diesel', 'Plug-In Hybrid / Petrol', 'Electric', 'Hybrid'],
    },
    {
      key: 'Transmission',
      label: 'Transmission',
      type: 'checkbox_group',
      options: ['10-Speed Automatic', '8-Speed Dual-Clutch PDK', '8-Speed Steptronic Sport', 'Automatic', 'Manual'],
    },
    {
      key: 'Year',
      label: 'Model Year',
      type: 'checkbox_group',
      options: ['2025', '2024', '2023', '2022', '2021', '2020'],
    },
  ],
  property: [
    {
      key: 'Property Type',
      label: 'Property Type',
      type: 'checkbox_group',
      options: ['Independent Luxury Villa', 'Duplex Sky Penthouse', 'Commercial Corporate Office', 'Luxury Apartment', 'Residential Plot'],
    },
    {
      key: 'Bedrooms',
      label: 'Bedrooms',
      type: 'checkbox_group',
      options: ['1 Bedroom', '2 Bedrooms', '3 Bedrooms', '4 Bedrooms', '5 Master En-suites', '6+ Bedrooms'],
    },
    {
      key: 'Furnished',
      label: 'Furnishing Status',
      type: 'checkbox_group',
      options: ['Fully Furnished (Roche Bobois)', 'Semi-Furnished (Custom Wardrobes & Light Fixtures)', 'Unfurnished', 'Ready Shell'],
    },
  ],
  electronics: [
    {
      key: 'Brand',
      label: 'Brand / Manufacturer',
      type: 'checkbox_group',
      options: ['Apple', 'Sony', 'Sony / Sigma', 'Sony Interactive Entertainment', 'Samsung', 'Dell', 'Asus', 'Canon'],
    },
    {
      key: 'PTA Status',
      label: 'PTA Mobile Approval',
      type: 'checkbox_group',
      options: ['Official PTA Approved (Tax Paid)', 'Non-PTA', 'Global Roaming'],
    },
    {
      key: 'Storage',
      label: 'Storage Capacity',
      type: 'checkbox_group',
      options: ['128 GB', '256 GB', '512 GB NVMe', '1 TB Ultra-Fast SSD', '2 TB Ultra-Fast Custom NVMe SSD'],
    },
  ],
  'home-furniture': [
    {
      key: 'Brand',
      label: 'Brand / Designer',
      type: 'checkbox_group',
      options: ['Natuzzi Italia', 'De\'Longhi', 'Herman Miller (USA)', 'Roche Bobois', 'Poltrona Frau'],
    },
    {
      key: 'Material',
      label: 'Material / Finish',
      type: 'checkbox_group',
      options: ['100% Full-Grain Protected Leather', 'Kiln-Dried European Hardwood', 'Pellicle 8Z Suspension', 'Solid Walnut', 'Italian Marble'],
    },
  ],
  'fashion-watches': [
    {
      key: 'Brand',
      label: 'Luxury Brand',
      type: 'checkbox_group',
      options: ['Rolex', 'Omega', 'Audemars Piguet', 'Patek Philippe', 'Cartier', 'Montblanc'],
    },
    {
      key: 'Case Diameter',
      label: 'Case Size',
      type: 'checkbox_group',
      options: ['40 mm', '41 mm', '42 mm', '43 mm', '44 mm'],
    },
    {
      key: 'Box & Papers',
      label: 'Documentation & Box',
      type: 'checkbox_group',
      options: ['Full Box, Warranty Card, Manuals & Tags', 'Watch Only', 'Archive Papers'],
    },
  ],
  'commercial-services': [
    {
      key: 'Engine Brand',
      label: 'Engine / Inverter Tech',
      type: 'checkbox_group',
      options: ['Huawei SUN2000-20KTL-M2 3-Phase Smart Hybrid', 'Perkins UK (1104 Series)', 'Cummins', 'CAT', 'Growatt'],
    },
    {
      key: 'System Capacity',
      label: 'Output Rating',
      type: 'checkbox_group',
      options: ['20.8 kW PV Array', '100 kVA / 80 kW (3-Phase, 400/230V)', '50 kVA', '250 kVA'],
    },
  ],
};
