var MongoMemoryServer = require('mongodb-memory-server').MongoMemoryServer;
var mongoose = require('mongoose');

var mongoServer;

beforeAll(async function() {
    mongoServer = await MongoMemoryServer.create();
    var mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

afterAll(async function() {
    await mongoose.disconnect();
    await mongoServer.stop();
});

afterEach(async function() {
    var collections = mongoose.connection.collections;
    for (var key in collections) {
        await collections[key].deleteMany({});
    }
});
