import { Department, District, Province } from '../models/locations.models';

export const LOCATION_DEPARTMENTS: Department[] = [
  { id: 'lima', name: 'Lima' },
  { id: 'arequipa', name: 'Arequipa' },
  { id: 'cusco', name: 'Cusco' },
];

export const LOCATION_PROVINCES: Province[] = [
  { id: 'lima-lima', name: 'Lima', departmentId: 'lima' },
  { id: 'lima-huaral', name: 'Huaral', departmentId: 'lima' },
  { id: 'lima-canete', name: 'Canete', departmentId: 'lima' },
  { id: 'arequipa-arequipa', name: 'Arequipa', departmentId: 'arequipa' },
  { id: 'arequipa-camana', name: 'Camana', departmentId: 'arequipa' },
  { id: 'arequipa-caylloma', name: 'Caylloma', departmentId: 'arequipa' },
  { id: 'cusco-cusco', name: 'Cusco', departmentId: 'cusco' },
  { id: 'cusco-urubamba', name: 'Urubamba', departmentId: 'cusco' },
  { id: 'cusco-canchis', name: 'Canchis', departmentId: 'cusco' },
];

export const LOCATION_DISTRICTS: District[] = [
  { id: 'lima-miraflores', name: 'Miraflores', provinceId: 'lima-lima' },
  { id: 'lima-san-isidro', name: 'San Isidro', provinceId: 'lima-lima' },
  { id: 'lima-barranco', name: 'Barranco', provinceId: 'lima-lima' },
  { id: 'lima-san-borja', name: 'San Borja', provinceId: 'lima-lima' },
  { id: 'lima-jesus-maria', name: 'Jesus Maria', provinceId: 'lima-lima' },
  { id: 'huaral-aucallama', name: 'Aucallama', provinceId: 'lima-huaral' },
  { id: 'huaral-chancay', name: 'Chancay', provinceId: 'lima-huaral' },
  { id: 'canete-san-vicente', name: 'San Vicente de Canete', provinceId: 'lima-canete' },
  { id: 'canete-asia', name: 'Asia', provinceId: 'lima-canete' },
  { id: 'arequipa-yanahuara', name: 'Yanahuara', provinceId: 'arequipa-arequipa' },
  { id: 'arequipa-cayma', name: 'Cayma', provinceId: 'arequipa-arequipa' },
  { id: 'arequipa-jose-luis-bustamante', name: 'Jose Luis Bustamante y Rivero', provinceId: 'arequipa-arequipa' },
  { id: 'camana-ocona', name: 'Ocona', provinceId: 'arequipa-camana' },
  { id: 'camana-mariscal-caceres', name: 'Mariscal Caceres', provinceId: 'arequipa-camana' },
  { id: 'caylloma-chivay', name: 'Chivay', provinceId: 'arequipa-caylloma' },
  { id: 'caylloma-majes', name: 'Majes', provinceId: 'arequipa-caylloma' },
  { id: 'cusco-santiago', name: 'Santiago', provinceId: 'cusco-cusco' },
  { id: 'cusco-san-sebastian', name: 'San Sebastian', provinceId: 'cusco-cusco' },
  { id: 'cusco-wanchaq', name: 'Wanchaq', provinceId: 'cusco-cusco' },
  { id: 'urubamba-ollantaytambo', name: 'Ollantaytambo', provinceId: 'cusco-urubamba' },
  { id: 'urubamba-urubamba', name: 'Urubamba', provinceId: 'cusco-urubamba' },
  { id: 'canchis-sicuani', name: 'Sicuani', provinceId: 'cusco-canchis' },
  { id: 'canchis-checacupe', name: 'Checacupe', provinceId: 'cusco-canchis' },
];
