# Fetch Table

A lightweight, dependency-minimal table generation library for handling remote data.

The library doesn't offer any CSS styling by default, but was created with TailwindCSS in mind—using the configuration,
you can assign CSS classes that suit you to selected HTML elements.

## Installation

The library can be installed in your project in several ways. The first is, of course, downloading the project and
including the JS file in your HTML page:

```html

<script type="text/javascript" src="/dist/table.bundle.js"></script>
```

Instead of downloading the files directly from the repository, you can install them using the NPM tool:

```shell

npm install @m-adamski/fetch-table
```

```javascript
import FetchTable from "@m-adamski/fetch-table";
```

You can also use the jsDelivr CDN by adding a JS file in your HTML document:

```html

<script type="text/javascript"
        src="https://cdn.jsdelivr.net/npm/@m-adamski/fetch-table/dist/table.bundle.min.js"></script>
```

## How to use it?

The first step is to add an empty HTML element that will contain the generated table:

```html

<div id="table">Loading..</div>
```

Then, you can create a new instance of the `FetchTable` and pass it the URL of the data source and the configuration
object:

```javascript
const fetchTable = new FetchTable("#table", {
    ajaxURL: "/ajax-data",
    ajaxMethod: "GET",
    columns: {
        name: {
            type: "text",
            label: "Name",
            sortable: true,
            searchable: true,
            filterable: true,
        },
        emailAddress: {
            type: "text",
            label: "Email Address",
            sortable: true,
            searchable: true,
            filterable: true,
        },
        age: {
            type: "text",
            label: "Age",
            sortable: true,
            searchable: true,
            filterable: true,
        },
        city: {
            type: "text",
            label: "City",
            sortable: true,
            searchable: true,
            filterable: true,
        },
    },
    components: {
        pagination: {
            active: false,
            pageSize: 20,
            availableSizes: [ 10, 20, 50, 100 ],
            style: "standard"
        },
        search: {
            active: true
        }
    }
});

// Load the initial data
fetchTable.refreshData();
```

The table doesn't send any request on its own when it is created, so call `refreshData()` to load the initial data.

As you can see, the configuration object contains several properties that can be used to customize the table - more
details about them can be found in the documentation below.

## Documentation

This documentation describes the configuration options validated by the `configSchema`. Use it to construct a valid
configuration object for initializing the table.

- ajaxURL (string, required)
    - Endpoint URL used for data fetching.

- ajaxMethod ("GET" | "POST", required)
    - HTTP method used for fetching.

- ajaxHeaders (Record<string, string>, optional)
    - Default:
        - Content-Type: application/json
        - X-Requested-With: XMLHttpRequest
        - X-Requested-By: fetch-table
    - Headers to be sent with each request. Provided headers replace the default ones, so repeat those you want to keep.

- debug (boolean, optional)
    - Default: false
    - Enables console logs and error outputs useful for development.

- columns (Record<string, Column>, required)
    - Map of column keys to their definitions.
    - Each value must conform to the column schema.

- elements (object, optional)
    - Allows customizing CSS classes, attributes, and DOM bindings for generated elements.

- components (object, required)
    - Enables/controls built-in UI components (pagination, search, filter).

### Column Configuration

Example:

```text
columns: {
    name: {
        type: "text",
        label: "Name", 
        sortable: true, 
        searchable: true,
        filterable: true
    }
}
```

- type ("text" | "html", required)
    - Data rendering type.

- label (string, required)
    - Header text is shown in the table for this column.

- className (string, optional)
    - CSS classes of the header cell. They replace classes from `elements.table.tableHead.tableCell`.

- cellClassName (string, optional)
    - CSS classes of body cells in this column. They replace classes from `elements.table.tableBody.tableCell`.
    - Classes of a single cell can be changed with `className` in the [response](#response-format), which takes precedence.

- sortable (boolean, required)
    - Enables sorting by this column when supported by your data source.

- searchable (boolean, required)
    - Information for the backend whether this column should be included in search queries. The library itself does not
      use it.

- filterable (boolean, required)
    - Allows this column to be used by the filter component.

### Elements Configuration

Example:

```text
elements: {
    table: {
        table: {
            className: "relative min-w-full divide-y divide-gray-300"
        },
        tableHead: {
            tableCell: {
                className: "px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
            }
        },
        tableBody: {
            tableBody: {
                className: "divide-y divide-gray-200"
            },
            tableCell: {
                className: "px-3 py-4 text-sm whitespace-nowrap text-gray-500"
            }
        },
        placeholder: {
            className: "text-center py-3",
            innerHTML: "No data available"
        }
    },
    filter: {
        container: {
            className: "flex items-center gap-4 py-2"
        },
        item: {
            label: {
                className: "text-sm font-medium text-gray-700"
            },
            select: {
                select: {
                    className: "rounded border-gray-300 text-sm"
                }
            }
        }
    }
}
```

All nested objects in elements accept:

- className (string, optional): CSS classes to apply.
- attributes (Record<string, string>, optional): Arbitrary attributes to set.
- innerHTML (string, optional where present): Custom HTML content.
- querySelector (string, optional where present): Use an existing element instead of creating one.

**Structure:**

- container (object, optional)
    - container (object, optional): Root container.
        - className, querySelector, attributes
    - header (object, optional): Container header area.
        - className, querySelector, attributes
    - footer (object, optional): Container footer area.
        - className, querySelector, attributes

- table (object, optional)
    - table (object, optional)
        - className, attributes
    - tableHead (object, optional)
        - tableHead (object, optional): Wrapper for thead
            - className, attributes
        - tableRow (object, optional): tr inside thead
            - className, attributes
        - tableCell (object, optional): th cells
            - className, attributes
    - tableBody (object, optional)
        - tableBody (object, optional): Wrapper for tbody
            - className, attributes
        - tableRow (object, optional): tr inside tbody
            - className, attributes
        - tableCell (object, optional): td cells
            - className, attributes
    - placeholder (object, optional)
        - className, innerHTML (string, optional), attributes
        - Rendered when there is no data.

- pagination (object, optional)
    - container (object, optional)
        - className, querySelector, attributes
    - button (object, optional)
        - default (object, optional): Default button style
            - className, attributes
        - active (object, optional): Current page button style
            - className, attributes
        - ellipsis (object, optional)
            - className, innerHTML, attributes
        - previous (object, optional)
            - className, innerHTML, attributes
        - next (object, optional)
            - className, innerHTML, attributes
    - sizeSelector (object, optional)
        - container (object, optional)
            - className, innerHTML, querySelector, attributes
        - select (object, optional)
            - className, attributes
        - option (object, optional)
            - className, attributes
    - description (object, optional)
        - container (object, optional)
            - className, querySelector, attributes

- search (object, optional)
    - container (object, optional)
        - className, querySelector, attributes
    - input (object, optional)
        - className, attributes

- filter (object, optional)
    - container (object, optional): Wrapper for all filters.
        - className, querySelector, attributes
    - item (object, optional): Individual filter styling.
        - container (object, optional)
            - className, attributes
        - label (object, optional)
            - className, attributes
        - select (object, optional): Select filter elements.
            - select (object, optional)
                - className, attributes
            - option (object, optional)
                - className, attributes
        - button (object, optional): Button filter elements.
            - container (object, optional)
                - className, attributes
            - button (object, optional)
                - default (object, optional)
                    - className, attributes
                - active (object, optional)
                    - className, attributes

### Components Configuration

Example:

```text
components: {
    pagination: {
        active: true,
        pageSize: 20,
        availableSizes: [ 10, 20, 50, 100 ],
        style: "standard",
        description: {
            active: true,
            innerHTML: "Showing _START_ - _END_ of _TOTAL_ entries (Page _PAGE_CURRENT_ of _PAGE_TOTAL_)"
        }
    },
    search: {
        active: true,
    },
    filter: {
        active: true,
        allLabel: "All",
        filters: [
            {
                columnName: "status",
                label: "Status",
                type: "select",
                values: [ "active", "inactive" ]
            },
            {
                columnName: "role",
                label: "Role",
                type: "button",
                values: [ "Admin", "User" ]
            }
        ]
    }
}
```

- pagination (object, required)
    - active (boolean, required): Enable/disable pagination UI and behavior.
    - pageSize (number, required): Items per page when pagination is active.
    - availableSizes (number[], required): Page size options for the selector.
    - style ("standard" | "simple", required): Visual style for pagination.
    - description (object, optional): Configure pagination info text.
        - active (boolean, required): Enable/disable the description text.
        - innerHTML (string, optional): Template string for the description. Default: `"Showing _START_ - _END_ of _TOTAL_ entries (Page _PAGE_CURRENT_ of _PAGE_TOTAL_)"`.
            - Supported placeholders:
                - `_START_`: Index of the first entry displayed on the current page.
                - `_END_`: Index of the last entry displayed on the current page.
                - `_TOTAL_`: Total number of records across all pages.
                - `_PAGE_CURRENT_`: Current page number.
                - `_PAGE_TOTAL_`: Total number of pages.

- search (object, required)
    - active (boolean, required): Enable/disable the search component.

- filter (object, optional)
    - active (boolean, required): Enable/disable the filter component.
    - allLabel (string, optional): Label of the reset / all filter value. It is empty when omitted.
    - filters (object[], optional): Array of filter definitions.
        - columnName (string, required): Column key associated with this filter.
        - label (string, optional): Label displayed for the filter. If omitted, `columnName` is used.
        - type ("button" | "select", required): Filter input type.
        - values ((string | null)[], required): Array of filter values. If `null` is not present, it will automatically be prepended to represent the unfiltered state.

### Sorting

Columns with `sortable: true` can be sorted by clicking the header or by focusing it and pressing Enter or Space. Sorting
by the same column again reverses the direction.

Headers of sortable columns have the `aria-sort` attribute with the value `none`, `ascending` or `descending`, so the
direction can be presented using only CSS classes. Example for Tailwind CSS:

```text
elements: {
    table: {
        tableHead: {
            tableCell: {
                className: "aria-[sort]:cursor-pointer aria-[sort=ascending]:after:content-['↑'] aria-[sort=descending]:after:content-['↓']"
            }
        }
    }
}
```

| Variant                        | Applies to                            |
|--------------------------------|---------------------------------------|
| `aria-[sort]:`                 | Headers of all sortable columns       |
| `aria-[sort=none]:`            | Sortable columns not currently sorted |
| `aria-[sort=ascending]:`       | The column sorted in ascending order  |
| `aria-[sort=descending]:`      | The column sorted in descending order |

See also the [complete Tailwind CSS configuration](#styling-with-tailwind-css). The sort can be also
[changed from the code](#changing-the-state).

### Request format

Every request contains the current state of the table. Parts which are not used are omitted.

| Part       | Sent when                                                          |
|------------|--------------------------------------------------------------------|
| search     | A phrase has been entered in the search field                      |
| pagination | The pagination component is active                                 |
| sort       | Data is sorted by a column. The direction is `ASC` or `DESC`       |
| filter     | At least one filter is selected. All filters should be met at once |

**GET**

The state is sent as query parameters. They are encoded in the URL, but presented here in a readable form:

```text
/ajax-data
    ?search=john
    &pagination[page]=1
    &pagination[size]=20
    &sort[column]=name
    &sort[direction]=ASC
    &filter[0]=status=active
    &filter[1]=role=Admin
```

- Each filter has the format `column=value`. The value may contain the `=` character, so split only at the first one.
- After the search field is cleared, `search` is sent with an empty value.
- Parameters are appended to the query string of `ajaxURL`, if there is any.

**POST**

The state is sent as JSON:

```json
{
    "search": "john",
    "pagination": { "page": 1, "size": 20 },
    "sort": { "column": "name", "direction": "ASC" },
    "filter": [
        { "columnName": "status", "value": "active" },
        { "columnName": "role", "value": "Admin" }
    ]
}
```

An empty object is sent when there is no state.

### Response format

The server is expected to respond with JSON in the following format:

```json
{
    "totalRecords": 95,
    "pagination": { "page": 1, "pageSize": 20, "totalPages": 5 },
    "data": [
        [
            { "column": "name", "value": "John", "className": "font-bold" },
            { "column": "age", "value": 30 },
            { "column": "city", "value": null }
        ]
    ]
}
```

- totalRecords (number, required): Number of records across all pages.
- pagination (object, optional): Required when the pagination component is active.
- data (required): Array of rows. Each row has to contain a cell for every configured column.
    - column (string, required): Column key.
    - value (string | number | null, required): Cell content. `null` is displayed as an empty cell.
    - className (string, optional): CSS classes of the cell. They replace classes from the configuration.

### Notes

- All properties marked “optional” can be omitted; if omitted and defaults are defined, those defaults are applied.
- Unknown properties are not validated by the schema and may be ignored at runtime.
- Ensure column definitions follow the column schema to avoid validation errors.
- Use querySelector in elements where supported to mount UI into existing DOM nodes; otherwise, components are created
  by the library.

## Styling with Tailwind CSS

A complete example of the `elements` configuration, which you can copy and adjust. The same configuration is used by the
[playground](#development), so run `pnpm dev` to see it in action.

```javascript
const button = "inline-flex items-center rounded-sm px-3 py-2 font-semibold cursor-pointer disabled:cursor-default disabled:opacity-50";
const defaultButton = `${ button } text-gray-900 hover:bg-gray-100`;
const activeButton = `${ button } bg-indigo-600 text-white`;
const field = "rounded-md bg-white px-3 py-1.5 outline-1 -outline-offset-1 outline-gray-300";

const headerCell = [
    "px-3 py-3 text-left font-semibold",

    // Only sortable columns have the "aria-sort" attribute
    "aria-[sort]:cursor-pointer aria-[sort]:hover:text-indigo-600 aria-[sort]:after:ml-1",
    "aria-[sort=none]:after:content-['↕'] aria-[sort=none]:after:opacity-30",
    "aria-[sort=ascending]:after:content-['↑']",
    "aria-[sort=descending]:after:content-['↓']",

    // Header focused with the keyboard
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600",
].join(" ");

const elements = {
    container: {
        header: { className: "flex flex-wrap items-center justify-between gap-4 py-3" },
        footer: { className: "flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 py-3" },
    },
    table: {
        table: { className: "min-w-full divide-y divide-gray-300 text-sm" },
        tableHead: { tableCell: { className: headerCell } },
        tableBody: {
            tableBody: { className: "divide-y divide-gray-200" },
            tableRow: { className: "hover:bg-gray-50" },
            tableCell: { className: "px-3 py-3 text-gray-600" },
        },
        placeholder: { className: "py-6 text-center text-gray-500", innerHTML: "No data available" },
    },
    search: {
        input: { className: field, attributes: { placeholder: "Search.." } },
    },
    filter: {
        container: { className: "flex flex-wrap gap-6" },
        item: {
            container: { className: "flex items-center gap-2" },
            label: { className: "text-gray-700" },
            select: { select: { className: field } },
            button: {
                button: { default: { className: defaultButton }, active: { className: activeButton } },
            },
        },
    },
    pagination: {
        button: {
            default: { className: defaultButton },
            active: { className: activeButton, attributes: { "aria-current": "page" } },
            previous: { innerHTML: "&lsaquo;", attributes: { "aria-label": "Previous page" } },
            next: { innerHTML: "&rsaquo;", attributes: { "aria-label": "Next page" } },
        },
        sizeSelector: {
            container: { className: "flex items-center gap-2", innerHTML: "<span>Rows per page</span>" },
            select: { className: field },
        },
    },
};
```

Pass it to the table together with the rest of the configuration:

```text
new FetchTable("#table", { ajaxURL: "/ajax-data", ajaxMethod: "GET", columns, components, elements });
```

Things to remember:

- **Classes are replaced, not merged.** For example, `cellClassName` of a column replaces all classes from
  `tableBody.tableCell`, so repeat those you want to keep: `px-3 py-3 text-gray-600 text-right`.
- **Tailwind CSS has to find the classes in your files.** If the configuration is stored in a file which is not scanned,
  e.g. a PHP class, add it with [`@source`](https://tailwindcss.com/docs/detecting-classes-in-source-files):
  `@source "../src/Controller";`.
- **Write complete class names.** Names built dynamically, e.g. `"text-" + color`, are not detected.

## Customizing functionality

As you may have noticed, when creating a new FetchTable instance, we create the `fetchTable` constant. It holds the table
instance, which you can use later in your code.

### Events

Use the `on()` method to register a listener:

```javascript
fetchTable.on("data-fetch", (data) => {
    console.log(`Received ${ data.totalRecords } records`);
});
```

**Requests**

| Event               | Data                                   | Dispatched                                       |
|---------------------|----------------------------------------|--------------------------------------------------|
| `before-data-fetch` | [Request][request]                     | Before the request is sent                       |
| `data-fetch`        | [Response data](#response-format)      | After a valid response is received               |
| `data-fetch-error`  | `{ error }`                            | When data could not be loaded or displayed       |
| `after-data-fetch`  | -                                      | After `data-fetch` or `data-fetch-error`         |

- Errors include network problems, HTTP error statuses and responses in an invalid format. In these cases the table keeps
  displaying the previous data, so use `data-fetch-error` to inform the user.
- A missing cell of a configured column is reported in the same way, but the previous data is already removed then.
- A new request aborts the pending one. For the aborted request only `before-data-fetch` is dispatched.

**User actions**

| Event                    | Data                              | Dispatched when                                        |
|--------------------------|-----------------------------------|--------------------------------------------------------|
| `search-change`          | `string`                          | The user stops typing in the search field              |
| `sort-change`            | `{ columnName, direction }`       | Data is sorted by a column                             |
| `filter-value-change`    | `{ columnName, value }` or `null` | A filter changes, `null` means that a filter was reset |
| `pagination-change`      | `{ page, pageSize }`              | The page changes                                       |
| `pagination-size-change` | `{ page, pageSize }`              | The page size changes                                  |

These events are dispatched before the state in `fetchTable.client` is updated and before the request is sent. They are
not dispatched when the state is changed from the code.

**e.g., additional request header**

```javascript
fetchTable.on("before-data-fetch", (request) => {
    request.headers.set("X-CSRF-Token", token);
});
```

**e.g., loading indicator and error message**

```javascript
fetchTable.on("before-data-fetch", () => {
    spinner.hidden = false;
    errorMessage.hidden = true;
});

fetchTable.on("data-fetch-error", () => errorMessage.hidden = false);
fetchTable.on("after-data-fetch", () => spinner.hidden = true);
```

[request]: https://developer.mozilla.org/en-US/docs/Web/API/Request

### Changing the state

The state of the table is available in `fetchTable.client`. Call `refreshData()` to apply the changes:

```javascript
fetchTable.client.searchQuery = "john";
fetchTable.client.sort = { columnName: "name", direction: "DESC" };
fetchTable.client.addFilter({ columnName: "status", value: "active" }, true); // true replaces the existing filter
fetchTable.client.removeFilter("role");
fetchTable.client.pagination = { page: 1, pageSize: 20 };

fetchTable.refreshData();
```

- Changing `searchQuery` returns to the first page. After changing filters set the first page in `pagination`.
- Headers of the table reflect the changed sort, but built-in search and filter fields do not reflect changes made from
  the code.

**e.g., custom search input**

```html
<input id="customSearch" type="text" name="customSearch" placeholder="Search.." />
```

```javascript

let searchTimeout = null;
const customSearchElement = document.getElementById("customSearch");
customSearchElement.addEventListener("keyup", function (event) {
    clearTimeout(searchTimeout);

    searchTimeout = setTimeout(() => {
        fetchTable.client.searchQuery = customSearchElement.value;
        fetchTable.refreshData();
    }, 500);
});
```

## Development

The project uses [pnpm](https://pnpm.io). Install dependencies and the browser used by the E2E tests:

```shell
pnpm install
pnpm exec playwright install chromium
```

| Command             | Description                                                                          |
|---------------------|--------------------------------------------------------------------------------------|
| `pnpm dev`          | Starts the playground: a live table connected to a mock API, built directly from src |
| `pnpm test`         | Runs unit and functional tests (Vitest, jsdom)                                       |
| `pnpm test:watch`   | Runs unit and functional tests in the watch mode                                     |
| `pnpm test:e2e`     | Runs tests in a real browser (Playwright), including the files from dist             |
| `pnpm test:e2e:ui`  | Opens the Playwright UI, where every step of a test can be inspected                 |
| `pnpm typecheck`    | Checks types of the library, the tests and the playground                            |
| `pnpm test:types`   | Checks type declarations from dist, as seen by users of the package                  |
| `pnpm build`        | Builds the library                                                                   |

Tests are divided into three layers which share the same mock API (`test/support/mock-api.ts`):

- `test/unit` - single modules, schemas and utilities.
- `test/functional` - complete table used through the public API.
- `test/e2e` - user scenarios in the playground and a smoke test of the distributed files.

## License

This project is open-source and free to use for both personal and commercial purposes. License: MIT
