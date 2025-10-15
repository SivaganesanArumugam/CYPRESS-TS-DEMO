
//generate random user
export function generateUser()
{
    const random = Math.floor(Math.random() * 10000);
    return {
        username: `user${random}`,
        password: `pass${random}`,
    };
}