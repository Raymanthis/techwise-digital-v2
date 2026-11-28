Most businesses run on spreadsheets, and most of the time that is fine. A spreadsheet is quick, familiar and flexible. The trouble starts when it quietly becomes the system the business depends on. This guide helps you tell the difference, so you only build an app when it will pay its way.

## Signs the spreadsheet has had its day

Look for these:

- More than one person needs to edit it at the same time, and someone is always waiting for the file.
- Copies are emailed around, and nobody is sure which is the latest.
- Work moves through steps, such as request, approval and sign-off, and someone chases each one by hand.
- Different people should see different things. Salaries or customer notes should not be visible to everyone.
- People need to use it on a phone or tablet, on site or on the road.
- Errors creep in because anyone can type anything into any cell.
- You need a record of who changed what, and when.

If three or more of these sound familiar, an app is worth a look.

## Signs you should keep the spreadsheet

Not every spreadsheet needs replacing. Keep it if:

- One person owns it and uses it for their own analysis.
- It is a one-off, such as a budget model or a quick comparison.
- It is mainly for working with numbers rather than recording information.
- Nobody else needs to touch it.

Excel is excellent at calculation and analysis. An app is better at collecting information, guiding people through steps and controlling who sees what. Plenty of businesses use both: an app to capture the data, and Excel or Power BI to analyse it.

## What Power Apps actually does

Power Apps lets you build a simple app on top of your data, with screens, forms and buttons that fit the job. Your team might use it to log a site visit with photos, request time off, raise an order or approve a purchase. The app can run in a browser and on a phone.

The data has to live somewhere. Common homes are SharePoint lists, which suit smaller jobs, and Microsoft Dataverse, which suits larger or more complex ones, or a database such as SQL Server. That choice matters more than the screens. It decides how well the app copes as the data grows.

## A gotcha worth knowing: the 500-record limit

Power Apps asks the data source to do the searching and filtering wherever it can. Microsoft calls this delegation. When a formula can't be passed to the data source, the app works only on the first 500 records by default, and you can raise that to 10,000 at most. The danger is that the app looks as if it works but quietly misses records.

This catches out teams who build a quick app on a spreadsheet that later grows. It is easy to avoid if you plan for it from the start. Microsoft explains the details in its [delegation guide](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview). Ask whoever builds your app how they will handle it.

## Five questions to ask yourself

1. How many people use this, and how many will in a year?
2. Does the work follow steps, with hand-offs between people?
3. Does anyone need it away from a desk?
4. What would it cost if the data were wrong, lost or seen by the wrong person?
5. Who will look after it after the first version goes live?

Mostly "one person" and "no" means keep the spreadsheet. Mostly "several people" and "yes" means plan an app.

## Think about licensing early

What you pay depends on what the app connects to and who uses it. Some Microsoft 365 licences include limited Power Apps use, and other uses need a separate licence. Microsoft's [Power Platform licensing overview](https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus) is the place to check current terms, and it is worth doing before you commit.

## Start small

You don't have to replace everything at once. Pick the one spreadsheet that causes the most pain, and build a small app around it. Involve the people who use it every day, move the existing data across carefully, and agree who owns the app from day one. Once it works, you will know what to do next.

## Not sure which side you are on?

Send us the spreadsheet, or describe how it is used. We will tell you honestly whether an app would help, and if it would not, we will say so. [Book a call](/contact#book) to talk it through.
