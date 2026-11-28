import { faker } from '@faker-js/faker';

export class RandomDataUtil {
  static getFirstName(): string {
    return faker.person.firstName();
  }

  static getLastName(): string {
    return faker.person.lastName();
  }

  static getFullName(): string {
    return faker.person.fullName();
  }

  static getEmail(): string {
    return faker.internet.email();
  }

  static getPhoneNumber(): string {
    return faker.phone.number();
  }

  static getUsername(): string {
    return faker.internet.username();
  }

  static getPassword(length: number = 10): string {
    return faker.internet.password({ length });
  }

  static getCountry(): string {
    return faker.location.country();
  }

  static getState(): string {
    return faker.location.state();
  }

  static getCity(): string {
    return faker.location.city();
  }

  static getStreet(): string {
    return faker.location.street();
  }

  static getStreetAddress(): string {
    return faker.location.streetAddress();
  }

  static getZipCode(): string {
    return faker.location.zipCode();
  }

  static getCurrentDate(): string {
    return new Date().toISOString().slice(0, 10);
  }

  static getRecentDate(days: number = 10): string {
    return faker.date.recent({ days }).toISOString().slice(0, 10);
  }

  static getFutureDate(years: number = 1): string {
    return faker.date.future({ years }).toISOString().slice(0, 10);
  }

  static getPastDate(years: number = 1): string {
    return faker.date.past({ years }).toISOString().slice(0, 10);
  }
}
