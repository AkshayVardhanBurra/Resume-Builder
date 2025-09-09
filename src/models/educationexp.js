


export class EducationExp {

    constructor(schoolName, concentration, startDate, endDate){
        this.schoolName = schoolName;
        this.concentration = concentration;
        this.startDate = startDate;
        this.endDate = endDate;
        this.id = crypto.randomUUID();
    }

    copyInstance(){
        return new EducationExp(this.schoolName, this.concentration, this.startDate, this.endDate);
    }

    
}