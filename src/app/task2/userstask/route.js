let users = [
  {
    id: 1,
    name: 'Ahmed',
    email: 'ahmed@test.com',
  },

  {
    id: 2,
    name: 'mohamed',
    email: 'mohamed@test.com',
  },

  {
    id: 3,
    name: 'tawfik',
    email: 'tawfik@test.com',
  },
];



export async function GET() {
  return Response.json(users);
}




export async function POST(request) {

  const body = await request.json();

  const newUser = {
    id: users.length + 1,
    name: body.name,
    email: body.email,
  };

  users.push(newUser);

  return Response.json({
    message: 'User Added Successfully',
    user: newUser,
  });
}




export async function DELETE(request) {

  const body = await request.json();

  users = users.filter(
    (user) => user.id !== body.id
  );

  return Response.json({
    message: 'User Deleted Successfully',
  });
}




export async function PUT(request) {

  const body = await request.json();

  users = users.map((user) => {

    if (user.id === body.id) {

      return {
        ...user,
        name: body.name,
        email: body.email,
      };
    }

    return user;
  });

  return Response.json({
    message: 'User Updated Successfully',
  });
}