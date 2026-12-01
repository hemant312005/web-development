package constructor;

public class Student {

	public static void main(String[] args) 
	{
		Student1 objStudent1=new Student1(12,"hemant");
		Student1 objStudent12=new Student1(objStudent1);

	}

}
class Student1
{
	 
	int age;
	String nameString;
    //paramaterized constructor
	public Student1(int a,String nm)
	{
		age=a;
		nameString=nm;
	}
    //copy constructor
	public Student1(Student1 rf) 
	{
		age=rf.age;
		nameString=rf.nameString;
        
	}
}