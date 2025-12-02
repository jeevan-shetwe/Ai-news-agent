Seed endpoint

To populate the database with example posts for development, send a POST request to:

`POST http://localhost:5000/api/posts/seed`

This will create several sample posts in categories `sports`, `politics`, and `technology`.

Remove or protect this endpoint before deploying to production.
