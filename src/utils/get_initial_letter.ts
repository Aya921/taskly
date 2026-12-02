
export const  getInitialLetter=(name: string)=> {
    if(name.length > 1) {
      return name.charAt(0).toUpperCase() + name.charAt(1).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }