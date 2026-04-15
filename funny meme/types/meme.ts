export interface MemeTemplate {
  id: string;
  name: string;
  imageUrl: string;
  width: number;
  height: number;
}

export interface MemeState {
  template: MemeTemplate | null;
  topText: string;
  bottomText: string;
  textColor: string;
  fontSize: number;
}