export class JobExp{
    constructor(compName, desc, posTitle, startDate, endDate, inProgress = false){

        this.compName = compName;
        this.desc = desc;
        this.posTitle = posTitle;
        this.startDate = startDate;
        this.endDate = endDate;
        this.inProgress = inProgress;
        this.id = crypto.randomUUID();

        if (inProgress){
            this.inProgress = true;
            this.endDate = null;
        }
    }
}