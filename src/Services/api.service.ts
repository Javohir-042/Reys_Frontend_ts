import axios from 'axios';
import type { IFlight, IUser, FlightDto, UserDto } from '../types/api';

const API = axios.create({
    baseURL: 'http://localhost:3000/api',
});

export const FlightService = {
    getAll: () => API.get<IFlight[]>('/flights').then(res => res.data),
    getOne: (id: number) => API.get<IFlight>(`/flights/${id}`).then(res => res.data),
    create: (data: FlightDto) => API.post<IFlight>('/flights', data).then(res => res.data),
    update: (id: number, data: Partial<FlightDto>) =>
        API.patch<IFlight>(`/flights/${id}`, data).then(res => res.data),
    delete: (id: number) => API.delete(`/flights/${id}`),
};

export const UserService = {
    getAll: () => API.get<IUser[]>('/users').then(res => res.data),
    getOne: (id: number) => API.get<IUser>(`/users/${id}`).then(res => res.data),
    create: (data: UserDto) => API.post<IUser>('/users', data).then(res => res.data),
    update: (id: number, data: Partial<UserDto>) => API.patch<IUser>(`/users/${id}`, data).then(res => res.data),
    delete: (id: number) => API.delete(`/users/${id}`),
};