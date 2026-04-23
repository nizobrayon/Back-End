import pkg from 'pg';

const { Poll } = pkg;

const poll = new Poll({
    user: 'postgres',
    host: 'localhost',
    database: 'plantas-stou',
    password: '123456',
    port: 5432,
})

export default poll;