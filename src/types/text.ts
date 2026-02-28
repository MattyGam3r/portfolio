
export default interface TextBoxInfo {
    //We need to store the text
    cur_idx: number; //The current number of text that we are up to
    text: string[]; //All of the text that we wish to display. In the future, we could make a smart
                        //algorithm that splits the text for us.
    blink?: boolean;
}