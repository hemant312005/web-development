class rectangle
{
	private int length;//encapsulation hidden data access through different class
	private int breadth;
	public void getlength(int l){
		length=l;
		
	}
	public void getbreadth(int b){
		breadth=b;
		
	}
	public void area()
	{
		System.out.println(length*breadth);
	}
	
   
}
public class Encapsulation 
{

	public static void main(String[] args) 
	{
		rectangle rf=new rectangle();
		rf.getlength(5);
		rf.getbreadth(6);
		System.out.println();
		rf.area();	
	}

}