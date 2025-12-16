// src/practice/practice.controller.ts
import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  ParseBoolPipe,
} from '@nestjs/common';
import { PracticeService } from './practice.service';

@Controller('practice')
export class PracticeController {
  constructor(private readonly practiceService: PracticeService) {}

  // ==========================================
  // ENDPOINTS NIVEL 1 - BÁSICOS
  // ==========================================

  @Get('all')
  findAll() {
    return this.practiceService.findAll();
  }

  @Get('user/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.practiceService.findOne(id);
  }

  // ==========================================
  // ENDPOINTS NIVEL 2 - FILTROS WHERE
  // ==========================================

  @Get('active')
  findActiveUsers() {
    return this.practiceService.findActiveUsers();
  }

  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.practiceService.findByEmail(email);
  }

  @Get('older-than/:age')
  findUsersOlderThan(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersOlderThan(age);
  }

  @Get('age-gte/:age')
  findUsersAgeGreaterOrEqual(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersAgeGreaterOrEqual(age);
  }

  @Get('younger-than/:age')
  findUsersYoungerThan(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersYoungerThan(age);
  }

  @Get('age-lte/:age')
  findUsersAgeLessOrEqual(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersAgeLessOrEqual(age);
  }

  @Get('not-age/:age')
  findUsersNotAge(@Param('age', ParseIntPipe) age: number) {
    return this.practiceService.findUsersNotAge(age);
  }

  @Get('without-age')
  findUsersWithoutAge() {
    return this.practiceService.findUsersWithoutAge();
  }

  @Get('with-age')
  findUsersWithAge() {
    return this.practiceService.findUsersWithAge();
  }

  @Get('by-ages')
  findUsersByAges(@Query('ages') ages: string) {
    // Convertir string "25,30,35" a array de números
    const agesArray = ages.split(',').map((age) => parseInt(age, 10));
    return this.practiceService.findUsersByAges(agesArray);
  }

  @Get('not-in-ages')
  findUsersNotInAges(@Query('ages') ages: string) {
    const agesArray = ages.split(',').map((age) => parseInt(age, 10));
    return this.practiceService.findUsersNotInAges(agesArray);
  }

  @Get('name-contains/:term')
  findUsersByNameContains(@Param('term') term: string) {
    return this.practiceService.findUsersByNameContains(term);
  }

  @Get('name-starts-with/:prefix')
  findUsersByNameStartsWith(@Param('prefix') prefix: string) {
    return this.practiceService.findUsersByNameStartsWith(prefix);
  }

  @Get('name-ends-with/:suffix')
  findUsersByNameEndsWith(@Param('suffix') suffix: string) {
    return this.practiceService.findUsersByNameEndsWith(suffix);
  }

  @Get('age-range')
  findUsersByAgeRange(
    @Query('min', ParseIntPipe) minAge: number,
    @Query('max', ParseIntPipe) maxAge: number,
  ) {
    return this.practiceService.findUsersByAgeRange(minAge, maxAge);
  }

  @Get('created-last-days/:days')
  findUsersCreatedInLastDays(@Param('days', ParseIntPipe) days: number) {
    return this.practiceService.findUsersCreatedInLastDays(days);
  }

  // ==========================================
  // ENDPOINTS NIVEL 3 - OPERADORES LÓGICOS
  // ==========================================

  @Get('active-older-30')
  findActiveUsersOlderThan30() {
    return this.practiceService.findActiveUsersOlderThan30();
  }

  @Get('young-or-old')
  findUsersYoungOrOld() {
    return this.practiceService.findUsersYoungOrOld();
  }

  @Get('active-or-senior')
  findActiveOrSenior() {
    return this.practiceService.findActiveOrSenior();
  }

  @Get('inactive')
  findInactiveUsers() {
    return this.practiceService.findInactiveUsers();
  }

  @Get('not-young')
  findNotYoungUsers() {
    return this.practiceService.findNotYoungUsers();
  }

  @Get('active-young-or-old')
  findActiveUsersYoungOrOld() {
    return this.practiceService.findActiveUsersYoungOrOld();
  }

  @Get('complex-combination')
  findComplexCombination() {
    return this.practiceService.findComplexCombination();
  }

  @Get('multiple-or')
  findMultipleOrConditions() {
    return this.practiceService.findMultipleOrConditions();
  }

  @Get('search/:term')
  searchUsers(@Param('term') term: string) {
    return this.practiceService.searchUsers(term);
  }

  @Get('exclude-inactive-minors')
  findUsersExcludingInactiveAndMinors() {
    return this.practiceService.findUsersExcludingInactiveAndMinors();
  }

  @Get('complex-multi-level')
  findComplexMultiLevel() {
    return this.practiceService.findComplexMultiLevel();
  }

  @Get('dynamic-filters')
  findUsersWithOptionalFilters(
    @Query('isActive') isActive?: string,
    @Query('minAge') minAge?: string,
    @Query('maxAge') maxAge?: string,
    @Query('searchName') searchName?: string,
  ) {
    const filters: any = {};

    if (isActive !== undefined) {
      filters.isActive = isActive === 'true';
    }
    if (minAge) {
      filters.minAge = parseInt(minAge, 10);
    }
    if (maxAge) {
      filters.maxAge = parseInt(maxAge, 10);
    }
    if (searchName) {
      filters.searchName = searchName;
    }

    return this.practiceService.findUsersWithOptionalFilters(filters);
  }
}
