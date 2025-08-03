{
  // interface - generic

  interface Developer<T, B = null> {
    name: string;
    computer: {
      brand: string;
      model: string;
      releaseYear: number;
    };
    smartwatch: T; // generic type for smartwatch
    bike?: B;
  }

  type PoorSmartwatch = {
    brand: string;
    model: string;
    display: string;
  };
  const poorDeveloper: Developer<PoorSmartwatch> = {
    name: "John Doe",
    computer: {
      brand: "Dell",
      model: "XPS 13",
      releaseYear: 2020,
    },
    smartwatch: {
      brand: "Apple",
      model: "Series 6",
      display: "OLED",
    },
  };

  type RichSmartwatch = {
    brand: string;
    model: string;
    display: string;
    heartRateMonitor: boolean;
    sleepTracking: boolean;
  };
  type Bike = {
    model: string;
    brand: string;
  };
  const richDeveloper: Developer<RichSmartwatch, Bike> = {
    name: "Jane Doe",
    computer: {
      brand: "Apple",
      model: "MacBook Pro",
      releaseYear: 2021,
    },
    smartwatch: {
      brand: "Samsung",
      model: "Galaxy Watch 3",
      display: "AMOLED",
      heartRateMonitor: true,
      sleepTracking: true,
    },
    bike: {
      model: "Mountain Bike",
      brand: "Trek",
    },
  };
}
