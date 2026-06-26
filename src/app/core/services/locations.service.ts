import { Injectable } from '@angular/core';

import { Department, District, Province } from '../models/locations.models';
import {
  LOCATION_DEPARTMENTS,
  LOCATION_DISTRICTS,
  LOCATION_PROVINCES,
} from './locations.mock';

@Injectable({
  providedIn: 'root',
})
export class LocationsService {
  getDepartments(): Department[] {
    return LOCATION_DEPARTMENTS.map((department) => ({ ...department }));
  }

  getProvinces(departmentId: string): Province[] {
    if (!departmentId) {
      return [];
    }

    return LOCATION_PROVINCES
      .filter((province) => province.departmentId === departmentId)
      .map((province) => ({ ...province }));
  }

  getDistricts(provinceId: string): District[] {
    if (!provinceId) {
      return [];
    }

    return LOCATION_DISTRICTS
      .filter((district) => district.provinceId === provinceId)
      .map((district) => ({ ...district }));
  }

  findDepartmentById(departmentId: string): Department | undefined {
    return LOCATION_DEPARTMENTS.find((department) => department.id === departmentId);
  }

  findDepartmentByName(name: string): Department | undefined {
    return LOCATION_DEPARTMENTS.find((department) => normalizeValue(department.name) === normalizeValue(name));
  }

  findProvinceById(provinceId: string): Province | undefined {
    return LOCATION_PROVINCES.find((province) => province.id === provinceId);
  }

  findProvinceByName(departmentId: string, name: string): Province | undefined {
    return LOCATION_PROVINCES.find(
      (province) =>
        province.departmentId === departmentId &&
        normalizeValue(province.name) === normalizeValue(name),
    );
  }

  findDistrictById(districtId: string): District | undefined {
    return LOCATION_DISTRICTS.find((district) => district.id === districtId);
  }

  findDistrictByName(provinceId: string, name: string): District | undefined {
    return LOCATION_DISTRICTS.find(
      (district) =>
        district.provinceId === provinceId &&
        normalizeValue(district.name) === normalizeValue(name),
    );
  }
}

function normalizeValue(value: string): string {
  return value.trim().toLowerCase();
}
