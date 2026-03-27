enum Type {
  OPEN_SPACE, 
  BUREAU_PRIVE, 
  SALLE_REUNION, 
  CABINE
}

export interface Space {
    id: string,
    name : string,
    description : string,
    capacity : number,
    type: Type
}