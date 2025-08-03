{
    // conditional type

    type a = null;
    type b = undefined;

    type x = a extends null ? true : false; // conditional type

    type y = a extends null ? true : b extends undefined ? undefined : any; 

    type San = {
        bike: string;
        car: string;
        ship: string;
    }

    // type CheckVehicle<T> = T extends "bike" | "car" | "ship" ? true : false;
    type CheckVehicle<T> = T extends keyof San ? true : false;

    // dependency on San
    type HasBike = CheckVehicle<'bike'>; // true
    type HasTruck = CheckVehicle<'truck'>; // false


}
