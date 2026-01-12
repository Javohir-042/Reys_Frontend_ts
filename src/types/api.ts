export interface IFlight {
    id: number;
    flightNum: string;
    flightCompany: string;
    departureTime: string;
    arrivalTime: string;
    users?: IUser[]; 
}

export interface IUser {
    id: number;
    userName: string;
    age: number;
    country: string;
    flightId: number;
    flight?: IFlight; 
}

export type FlightDto = Omit<IFlight, 'id' | 'users'>;
export type UserDto = Omit<IUser, 'id' | 'flight'>;