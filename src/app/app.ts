import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Country {
  id: number;
  name: string;
}

interface City {
  id: number;
  name: string;
  country: number;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'metormete';

  countries: Country[] = [
    { id: 1, name: 'საქართველო' },
    { id: 2, name: 'საფრანგეთი' },
    { id: 3, name: 'გერმანია' }
  ];

  cities: City[] = [
    { id: 10, name: 'თბილისი', country: 1 },
    { id: 11, name: 'ბათუმი', country: 1 },
    { id: 12, name: 'ქუთაისი', country: 1 },
    { id: 20, name: 'პარიზი', country: 2 },
    { id: 21, name: 'მარსელი', country: 2 },
    { id: 30, name: 'ბერლინი', country: 3 },
    { id: 31, name: 'მიუნხენი', country: 3 }
  ];

  registrationForm: FormGroup;
  submittedData: any = null;
  filteredCities: City[] = [];

  constructor(private fb: FormBuilder) {
    this.registrationForm = this.fb.group({
      country: ['', Validators.required],
      city: [{ value: '', disabled: true }, Validators.required],
      colors: ['', Validators.required],
      fullbody: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(500)]],
      active: [false, Validators.requiredTrue]
    });

    // Listen to country changes to filter cities
    this.registrationForm.get('country')?.valueChanges.subscribe(countryId => {
      if (countryId) {
        this.filteredCities = this.cities.filter(city => city.country === countryId);
        this.registrationForm.get('city')?.enable();
        this.registrationForm.get('city')?.setValue('');
      } else {
        this.filteredCities = [];
        this.registrationForm.get('city')?.disable();
      }
    });
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      this.submittedData = this.registrationForm.value;
      // Add country and city names
      const selectedCountry = this.countries.find(c => c.id === this.submittedData.country);
      const selectedCity = this.cities.find(c => c.id === this.submittedData.city);
      this.submittedData.countryName = selectedCountry ? selectedCountry.name : '';
      this.submittedData.cityName = selectedCity ? selectedCity.name : '';
    }
  }

  getSelectedCountry() {
    const id = this.registrationForm.get('country')?.value;
    return this.countries.find(c => c.id === id);
  }

  getSelectedCity() {
    const id = this.registrationForm.get('city')?.value;
    return this.cities.find(c => c.id === id);
  }
}
