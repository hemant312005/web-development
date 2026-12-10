package model;
public class Student 
{
  private int id;
  private String name;
  private int age;
  private String course;
  private double marks;
  private String phonenumber;
  public Student()
  {
	  
  }
//  public Student(int id,String name,int age,String Course,double marks,String phoneNumber)
//  {
//	  
//  }
  public void setId(int id)
  {
	  this.id=id;
  }
  public int getId()
  {
	  return id;
  }
  public void setname(String name)
  {
	  this.name=name;
  }
  public String getname()
  {
	  return name;
  }
  public void setage(int age)
  {
	  this.age=age;
  }
  public int getage()
  {
	  return age;
  }
  public void setmobilenumber(String mobile)
  {
	  phonenumber=mobile;
  }
  public String getmobilenumber()
  {
	  return phonenumber;
  }
  public void course(String course)
  {
	  this.course=course;
  }
  public String getcourse()
  {
	  return course;
  }
  public void marks(double marks)
  {
	  this.marks=marks;
  }
  public double getmarks()
  {
	  return marks;
  }
}
