public class Polymorphism 
{

	public static void main(String[] args) 
	{
		Student6 rfStudent6=new Student6();
		Student7 rfStudent7=new Student7();
		rfStudent7.print1();
	}
	

}
class Student6 
{
	public Student6()
	{
		this(45);
	}
	public Student6(int age)
	{
		this(45,"hemant");
	}
	public Student6(int age,String name)
	{
		System.out.println("hemant");
	}
	public static void print1()
	{
		System.out.println("hello i am ");
	}
}

class Student7 extends Student6
{
	
	public static void print1()
	{
		System.out.println("hell  i am call from student7");
	}
}