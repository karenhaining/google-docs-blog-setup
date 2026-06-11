
# Setup
This document describes how to set up your blog.

## Step 1: Setup Root Folder
You will need a folder to keep track of all the files that are available to your friends. I will refer to this as the "root folder".
- Create a folder (titled "Published" or "Viewable" or something like that)
- As you add people to your blog, share this folder with your friends with "Commenter" level acces.
    - You should be the only one with "Editor" privileges

## Step 2: Blog Home Page
The blog home lives in Google Sheets. This will serve as a "homepage" where you can display all your posts.
- Create a Google Sheet in the root folder.
    - This will automatically give your friends comment access if you followed step 1. You can create it outside the folder with "Viewer" level access but then you have to remember to give new friends access to both the root folder and the blog home page.
- Rename the first tab to "Home". Fill it with whatever welcome message you want :)

## Step 3: Create Posts Page
This will serve as the page where you keep track of all your posts!
- Create a new tab on your Google Sheet titled "Posts".
- Add the following columns: 
    - Notified? - this will be used for the email script to determine whether or not an email needs to be sent
    - Series - series title (if you want your posts to be organized into series)
    - Title - the title of your post
    - Tags - any tags you want to add to your post
    - Link - link to the post document

![Posts Tab](pictures/PostsTab.png)

## Step 4: Create Subscription Capabilities
Your friends can fill out a Google Form to subscribe to email notifications!
- Create a Google Form in the root folder. This will automatically give them the ability to fill out the form.
    - Again, you can move it out of the folder if you want but have to remember to give your friends viewing/responder access if you choose to do so.
- Enable the "email collection" option. That's all you really need -- your friends will only be able to subscribe with the account they are logged into with.
    - In the below picture I have both a subscribe and unsubscribe option. Um unsubscribing isn't implemented yet, but who would want to do that
- Publish your form

![Subscription Form](pictures/SubscriptionForm.png)

- Link the responses to your blog page (Responses tab => "Link to Sheet"). This will automatically create a new tab on your blog page with responses from your friends.
- Rename this tab to "Subscribers"
    - Yes, this means your friends will be able to see everyone who subscribed too. Slightly awkward but whatever
- Since someone can submit the form multiple times, in an empty cell (I suggest F2) put the following: `=UNIQUE(C2:C)`. This will make a unique list of the subscribers that you can send the email to. The important thing is that `C` is the column of the email addresses, and the email addresses start on row `2`.

![Subscribers Tab](pictures/SubscribersTab.png)

- Add the form to your Home tab so your friends can see it!

![Updated Home Page](pictures/BlogHomeWithForm.png)

## Step 5: Add Email Notifications
Now it's time to add email notification functionality!
- Insert a new row ABOVE your headers. We will come back to this later
- Open up Google Apps Script (Extensions => Apps Script). You will automatically be put on a blank file called `Code.gs`
- Copy `scripts/Code.gs` into the file
    - If ordered columns differently/used different cells than the ones I suggested, take a look at the constants (all that stuff with capitalized names at the start of the file) and update accordingly
    - You can edit the email subject and body too (look for the variables `emailSubject` and `emailBody`) if you know what you're doing. Right now it's very basic default messages
- Save the file and exit
- To create a button, insert a drawing in a cell in the top row. I suggest the box with round edges and labeling it "Notify" (see picture at end). You will likely have to resize the drawing to get it to fit in the row correct
- Hover/right click on the drawing and select the three dots. Select "Assign script" and enter "notify". Now when you click on the drawing, it will act as a button and run the `notify` function in `Code.gs`!
    - The way the `notify` function works is that it looks for the first blank row on the tab, sends an email to all the unique subscribers, and then adds "SENT!" to the "Notified?" column. 
    - Umm I don't have great error guards yet so yeah if everything has been sent and you click the button again yeah it'll probably send a blank email to your friends
    - And yeah! if you want to resend an email, delete the "SENT!" text from the column and try again (remember, it looks for the first BLANK column)

![Full Posts Page](pictures/FullPostsPage.png)


## Step 6: Prettify Things
And YAY! You're done :) This is a bare bones setup, so go crazy and make your sheet as nice and colorful as you want! 

It would also be nice if you could include a link back to this repo on your homepage both for credit, as well as for source code for your friends to start their own blogs :)
