export enum ProjectType {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  HEALTHCARE = 'Healthcare',
  INFRASTRUCTURE = 'Infrastructure',
  INDUSTRIAL = 'Industrial',
  EDUCATIONAL = 'Educational'
}

export enum TeamSize {
  SMALL = 'Small (< 10)',
  MEDIUM = 'Medium (10 - 50)',
  LARGE = 'Large (50+)'
}

export enum ContractType {
  DESIGN_BID_BUILD = 'Design-Bid-Build (Traditional)',
  DESIGN_BUILD = 'Design-Build',
  IPD = 'Integrated Project Delivery',
  CM_AT_RISK = 'CM at Risk'
}

export interface RACIRow {
  activity: string;
  bimManager: string;
  projectManager: string;
  architect: string;
  structuralEng: string;
  mepEng: string;
  contractor: string;
  client: string;
}

export interface ModelOwnershipRow {
  modelElement: string;
  disciplineOwner: string;
  lodTarget: string;
  software: string;
  notes: string;
}

export interface ZoneResponsibilityRow {
  levelOrZone: string;
  primaryDiscipline: string;
  coordinationLead: string;
  specialRequirements: string;
}

export interface GeneratedMatrices {
  projectName: string;
  raciMatrix: RACIRow[];
  modelOwnership: ModelOwnershipRow[];
  zoneResponsibility: ZoneResponsibilityRow[];
  summary: string;
}

export interface FormData {
  projectName: string;
  projectType: ProjectType;
  teamSize: TeamSize;
  contractType: ContractType;
  language: 'English' | 'Arabic';
}