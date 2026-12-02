public class Student 
{
    
	class Doctor
	{
		int x=45;
		class hospital
		{
		 int y=5;
		}
	}
	public static void main(String[] args) 
	{
		Student.Doctor doctor= new Student().new Doctor();
		Student.Doctor.hospital hobj=new Student().new Doctor().new hospital();
		System.out.println(hobj.y);
		System.out.println(doctor.x);
		//outer class
		Mobile mob=new Mobile();
        System.out.println(mob.s);
        System.out.println(Mobile.n);
	}

}
class Mobile{
   int s=45;
   static int n=54;
}