## Code Review Exercise

## Issue #1: Unresponsive Navbar Links

The links, styled as buttons, in the navbar behave unreliably when they are clicked on. Sometimes they work as appropriate, other times the text gets selected instead of acting as a link. This results in a frustrating navigation experience for the user as the navigation does not work reliably every time. 

The behavior is caused by the usage of the "hover-transition" class for each anchor element in the navbar. Removing this unnecessary class from each navbar link solves the issue.

In addition, for this website, making the navigational links into buttons instead of links would likely be more appropriate and allow for more control over styling.

Initial Code:

```html
<li class="nav-list-item">
    <a href="#Introduction" class="nav-link hover-transition"
        >Introduction</a
    >
</li>
```

Solution:

```html
<li class="nav-list-item">
    <a href="#Introduction" class="nav-link"
        >Introduction</a
    >
</li>
```


## Issue #2: "Load New Cats Facts" button does not work'

Upon loading the page, the fetchCatFacts() function in index.js works without issue. However, when the "Load New Cats Facts" button is clicked, the function fails with the following error:

![An image of the function error](./code-review-images/fetchcatfactserror.png)

The error happens before the try block is reached, in the createLoadingContainer() function call that is made. The function attempts to query for an element with the class "loading-container" but because fetchCatFacts() changes the class of the loading container to "display-none" it cannot be found. This causes the querySelector() call to return a null value.

This issue can be fixed by ensuring that the load-container class is not removed from the DOM element by the code inside the finally block within the fetchCatFacts() function.

Initial Code:

```js
} finally {
const loading = document.querySelector('.loading-container');
loading.setAttribute('class', 'display-none');
}
```

Updated Code:

```js
} finally {
const loading = document.querySelector('.loading-container');
loading.setAttribute('class', 'loading-container display-none');
}
```

