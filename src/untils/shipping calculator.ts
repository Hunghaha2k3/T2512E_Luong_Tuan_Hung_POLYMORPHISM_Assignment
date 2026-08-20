export class ShippingCalculator {
        private readonly baseFee: number = 15000; 
        private readonly pricePerKm = 5000;
        private readonly priceOverWeight = 4000;
        private readonly OverWeight = 5;
        private readonly expressFee = 30;
        private readonly promoteCodeSale10 = "SALE10";
        private readonly promoteCodeSale10Value = 10;
        private readonly promoteCoderomoteCodeFreeShip = "FREESHIP";
        private readonly promoteCoderomoteCodeFreeShipValue = 20000;

    public calculateBaseFee(distanceKm: number, weightKg: number): number {
        let totalFee = this.baseFee;
        totalFee += distanceKm * this.pricePerKm;
        if(weightKg > this.OverWeight) {
            totalFee += (weightKg - this.OverWeight) * 4000;
        }
        return totalFee;
    }

    public applyExpressSurcharge(baseFee: number, isExpress: boolean): number {
        return isExpress ? (baseFee * (1 + this.expressFee/100)) : baseFee
    }

    public applyPromoCode(totalFee: number, promoCode: string): number {
        if (promoCode === this.promoteCodeSale10) {
            return totalFee * (100 + this.promoteCodeSale10Value)/100; 
        } else if(promoCode === this.promoteCoderomoteCodeFreeShip) {
            return totalFee > this.promoteCoderomoteCodeFreeShipValue ? (totalFee - this.promoteCoderomoteCodeFreeShipValue) : totalFee;
        }
        return totalFee;
    }

    public calculateTotalShipping(distanceKm: number, weightKg: number, isExpress: boolean, promoCode: string): string {
        const baseFee = this.calculateBaseFee(distanceKm, weightKg);
        const baseFee2 = this.applyExpressSurcharge(baseFee, isExpress);
        const baseFee3 = this.applyPromoCode(baseFee2, promoCode);
        return `${baseFee3}`;
    }
}

const distanceKm: number = 12;
const weightKg: number = 8;
const SC1 = new ShippingCalculator();
SC1.calculateTotalShipping(distanceKm, weightKg, true, "SALE10");
