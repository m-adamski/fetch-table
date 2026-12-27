import { z } from "zod/mini";
export declare const configSchema: z.ZodMiniObject<{
    ajaxURL: z.ZodMiniString<string>;
    ajaxMethod: z.ZodMiniEnum<{
        GET: "GET";
        POST: "POST";
    }>;
    ajaxHeaders: z.ZodMiniDefault<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    debug: z.ZodMiniDefault<z.ZodMiniBoolean<boolean>>;
    columns: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
        type: z.ZodMiniEnum<{
            text: "text";
            html: "html";
        }>;
        label: z.ZodMiniString<string>;
        className: z.ZodMiniOptional<z.ZodMiniString<string>>;
        cellClassName: z.ZodMiniOptional<z.ZodMiniString<string>>;
        filterable: z.ZodMiniBoolean<boolean>;
        searchable: z.ZodMiniBoolean<boolean>;
        sortable: z.ZodMiniBoolean<boolean>;
    }, z.core.$strip>>;
    elements: z.ZodMiniOptional<z.ZodMiniObject<{
        container: z.ZodMiniOptional<z.ZodMiniObject<{
            container: z.ZodMiniOptional<z.ZodMiniObject<{
                querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
            header: z.ZodMiniOptional<z.ZodMiniObject<{
                querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
            footer: z.ZodMiniOptional<z.ZodMiniObject<{
                querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        table: z.ZodMiniOptional<z.ZodMiniObject<{
            table: z.ZodMiniOptional<z.ZodMiniObject<{
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
            tableHead: z.ZodMiniOptional<z.ZodMiniObject<{
                tableHead: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                tableRow: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                tableCell: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            tableBody: z.ZodMiniOptional<z.ZodMiniObject<{
                tableBody: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                tableRow: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                tableCell: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniObject<{
                innerHTML: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        pagination: z.ZodMiniOptional<z.ZodMiniObject<{
            container: z.ZodMiniOptional<z.ZodMiniObject<{
                querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
            button: z.ZodMiniOptional<z.ZodMiniObject<{
                default: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                active: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                ellipsis: z.ZodMiniOptional<z.ZodMiniObject<{
                    innerHTML: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                previous: z.ZodMiniOptional<z.ZodMiniObject<{
                    innerHTML: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                next: z.ZodMiniOptional<z.ZodMiniObject<{
                    innerHTML: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            sizeSelector: z.ZodMiniOptional<z.ZodMiniObject<{
                container: z.ZodMiniOptional<z.ZodMiniObject<{
                    innerHTML: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                select: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                option: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            description: z.ZodMiniOptional<z.ZodMiniObject<{
                container: z.ZodMiniOptional<z.ZodMiniObject<{
                    querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        search: z.ZodMiniOptional<z.ZodMiniObject<{
            container: z.ZodMiniOptional<z.ZodMiniObject<{
                querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
            input: z.ZodMiniOptional<z.ZodMiniObject<{
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        filter: z.ZodMiniOptional<z.ZodMiniObject<{
            container: z.ZodMiniOptional<z.ZodMiniObject<{
                querySelector: z.ZodMiniOptional<z.ZodMiniString<string>>;
                className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            }, z.core.$strip>>;
            item: z.ZodMiniOptional<z.ZodMiniObject<{
                container: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                label: z.ZodMiniOptional<z.ZodMiniObject<{
                    className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                }, z.core.$strip>>;
                select: z.ZodMiniOptional<z.ZodMiniObject<{
                    select: z.ZodMiniOptional<z.ZodMiniObject<{
                        className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                        attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                    }, z.core.$strip>>;
                    option: z.ZodMiniOptional<z.ZodMiniObject<{
                        className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                        attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                button: z.ZodMiniOptional<z.ZodMiniObject<{
                    container: z.ZodMiniOptional<z.ZodMiniObject<{
                        className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                        attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                    }, z.core.$strip>>;
                    button: z.ZodMiniOptional<z.ZodMiniObject<{
                        default: z.ZodMiniOptional<z.ZodMiniObject<{
                            className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                            attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                        }, z.core.$strip>>;
                        active: z.ZodMiniOptional<z.ZodMiniObject<{
                            className: z.ZodMiniOptional<z.ZodMiniString<string>>;
                            attributes: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    components: z.ZodMiniObject<{
        search: z.ZodMiniObject<{
            active: z.ZodMiniBoolean<boolean>;
        }, z.core.$strip>;
        filter: z.ZodMiniOptional<z.ZodMiniObject<{
            active: z.ZodMiniBoolean<boolean>;
            allLabel: z.ZodMiniOptional<z.ZodMiniString<string>>;
            filters: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniObject<{
                columnName: z.ZodMiniString<string>;
                label: z.ZodMiniOptional<z.ZodMiniString<string>>;
                type: z.ZodMiniEnum<{
                    button: "button";
                    select: "select";
                }>;
                values: z.ZodMiniArray<z.ZodMiniNullable<z.ZodMiniString<string>>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        pagination: z.ZodMiniObject<{
            active: z.ZodMiniBoolean<boolean>;
            pageSize: z.ZodMiniNumber<number>;
            availableSizes: z.ZodMiniArray<z.ZodMiniNumber<number>>;
            style: z.ZodMiniEnum<{
                standard: "standard";
                simple: "simple";
            }>;
            description: z.ZodMiniOptional<z.ZodMiniObject<{
                active: z.ZodMiniBoolean<boolean>;
                innerHTML: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ConfigSchema = z.infer<typeof configSchema>;
export type ConfigInputSchema = z.input<typeof configSchema>;
