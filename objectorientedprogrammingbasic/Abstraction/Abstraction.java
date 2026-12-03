public class Abstraction {

	public static void main(String[] args) 
	{
		Student4 rfS=new Student4();
//		Student3 rfs2=new Studen3(); error because it is abstract class

	}

}
//student3 object can not be created because we make it abstract
abstract class Student3
{
	 int age;
	 int rollno;
	 //concrete method
	 public void getstudentDetails()
	 {
		 
	 }
	 //abstract method
	 public abstract void print();
	 
}
class KfcMinal extends Student3
{
	public void ac()
	{
		System.out.println("croma");
	}
}
class KfcChunabhatti extends Student3
{
	public void ac()
	{
		System.out.println("DAIKIN");
	}
}
class Student4
{
	
}