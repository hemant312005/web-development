package service;
import model.Student;
public class StudentService 
{
  Student rf=new Student();
  String data[]={"82","Hemant","btech","21","9329692269","60.55"};
  public void load()
  {
	  rf.setId(Integer.parseInt(data[0]));
	 rf.setname(data[1]);
	 rf.setage(Integer.parseInt(data[3]));
	 rf.setmobilenumber(data[4]);
	 rf.course(data[2]);
	 rf.marks(Double.parseDouble(data[5]));
  }
  public void fetch()
  {
	  System.out.println("id: "+rf.getId());
	  System.out.println("name: "+rf.getname());
	  System.out.println("age: "+rf.getage());
	  System.out.println("mobile no: "+rf.getmobilenumber());
	  System.out.println("course: "+rf.getcourse());
	  System.out.println("marks: "+rf.getmarks());
  }
  
  
}
