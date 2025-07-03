class GeneralBehaviour{
  private static _instance:GeneralBehaviour | null = null;
  public static get instance(): GeneralBehaviour {
      if (this._instance === null) this._instance = new GeneralBehaviour();
      return this._instance;
  }
  tick(){

  }
  behaviour(){
    this.tick()
  }
  reset(){

  }
}

export const generalBehaviour:GeneralBehaviour = GeneralBehaviour.instance;
