export class Drive {
    constructor (public driverId: string, public fullName: string, public experienceYears: number, public rating: number) {}
    public getDetails(): string {
        return `Mã: ${this.driverId}`;
    }
}