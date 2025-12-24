var mongoose = require('mongoose');
var Campground = require('../../models/campGround');

describe('Campground Model', function() {
    test('should create a campground with valid data', async function() {
        var campgroundData = {
            name: 'Test Campground',
            price: '25',
            image: 'https://example.com/image.jpg',
            description: 'A test campground',
            author: {
                id: new mongoose.Types.ObjectId(),
                username: 'testuser'
            }
        };

        var campground = await Campground.create(campgroundData);

        expect(campground.name).toBe('Test Campground');
        expect(campground.price).toBe('25');
        expect(campground.author.username).toBe('testuser');
    });

    test('should find all campgrounds', async function() {
        await Campground.create({
            name: 'Camp 1',
            price: '20',
            image: 'https://example.com/1.jpg',
            description: 'Description 1'
        });
        await Campground.create({
            name: 'Camp 2',
            price: '30',
            image: 'https://example.com/2.jpg',
            description: 'Description 2'
        });

        var campgrounds = await Campground.find({});

        expect(campgrounds.length).toBe(2);
    });

    test('should find campground by id', async function() {
        var created = await Campground.create({
            name: 'Findable Camp',
            price: '15',
            image: 'https://example.com/find.jpg',
            description: 'Can be found'
        });

        var found = await Campground.findById(created._id);

        expect(found.name).toBe('Findable Camp');
    });

    test('should update campground', async function() {
        var created = await Campground.create({
            name: 'Original Name',
            price: '10',
            image: 'https://example.com/original.jpg',
            description: 'Original description'
        });

        await Campground.findByIdAndUpdate(created._id, { name: 'Updated Name' });
        var updated = await Campground.findById(created._id);

        expect(updated.name).toBe('Updated Name');
    });

    test('should delete campground', async function() {
        var created = await Campground.create({
            name: 'To Be Deleted',
            price: '5',
            image: 'https://example.com/delete.jpg',
            description: 'Will be deleted'
        });

        await Campground.findByIdAndDelete(created._id);
        var found = await Campground.findById(created._id);

        expect(found).toBeNull();
    });
});
