import { z } from "zod/mini";
import { columnSchema } from "./column";

export const configSchema = z.object({
    "ajaxURL": z.string(),
    "ajaxMethod": z.enum(["GET", "POST"]),
    "ajaxHeaders": z._default(z.record(z.string(), z.string()), {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        "X-Requested-By": "fetch-table"
    }),
    "debug": z._default(z.boolean(), false),
    "columns": z.record(z.string(), columnSchema), // z.array(columnSchema),
    "elements": z.optional(z.object({
        "container": z.optional(z.object({
            "container": z.optional(z.object({
                "className": z.optional(z.string()),
                "querySelector": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
            "header": z.optional(z.object({
                "className": z.optional(z.string()),
                "querySelector": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
            "footer": z.optional(z.object({
                "className": z.optional(z.string()),
                "querySelector": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
        })),
        "table": z.optional(z.object({
            "table": z.optional(z.object({
                "className": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
            "tableHead": z.optional(z.object({
                "tableHead": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "tableRow": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "tableCell": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                }))
            })),
            "tableBody": z.optional(z.object({
                "tableBody": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "tableRow": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "tableCell": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                }))
            })),
            "placeholder": z.optional(z.object({
                "className": z.optional(z.string()),
                "innerHTML": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            }))
        })),
        "pagination": z.optional(z.object({
            "container": z.optional(z.object({
                "className": z.optional(z.string()),
                "querySelector": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
            "button": z.optional(z.object({
                "default": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "active": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "ellipsis": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "innerHTML": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "previous": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "innerHTML": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "next": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "innerHTML": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
            })),
            "sizeSelector": z.optional(z.object({
                "container": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "innerHTML": z.optional(z.string()),
                    "querySelector": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "select": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "option": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                }))
            })),
            "description": z.optional(z.object({
                "container": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "querySelector": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
            })),
        })),
        "search": z.optional(z.object({
            "container": z.optional(z.object({
                "className": z.optional(z.string()),
                "querySelector": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
            "input": z.optional(z.object({
                "className": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            }))
        })),
        "filter": z.optional(z.object({
            "container": z.optional(z.object({
                "className": z.optional(z.string()),
                "querySelector": z.optional(z.string()),
                "attributes": z.optional(z.record(z.string(), z.string())),
            })),
            "item": z.optional(z.object({
                "container": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "label": z.optional(z.object({
                    "className": z.optional(z.string()),
                    "attributes": z.optional(z.record(z.string(), z.string())),
                })),
                "select": z.optional(z.object({
                    "select": z.optional(z.object({
                        "className": z.optional(z.string()),
                        "attributes": z.optional(z.record(z.string(), z.string())),
                    })),
                    "option": z.optional(z.object({
                        "className": z.optional(z.string()),
                        "attributes": z.optional(z.record(z.string(), z.string())),
                    }))
                })),
                "button": z.optional(z.object({
                    "container": z.optional(z.object({
                        "className": z.optional(z.string()),
                        "attributes": z.optional(z.record(z.string(), z.string())),
                    })),
                    "button": z.optional(z.object({
                        "default": z.optional(z.object({
                            "className": z.optional(z.string()),
                            "attributes": z.optional(z.record(z.string(), z.string())),
                        })),
                        "active": z.optional(z.object({
                            "className": z.optional(z.string()),
                            "attributes": z.optional(z.record(z.string(), z.string())),
                        }))
                    })),
                })),
            })),
        })),
    })),
    "components": z.object({
        "search": z.object({
            "active": z.boolean(),
        }),
        "filter": z.optional(z.object({
            "active": z.boolean(),
            "allLabel": z.optional(z.string()),
            "filters": z.optional(z.array(z.object({
                "columnName": z.string(),
                "label": z.optional(z.string()),
                "type": z.enum(["button", "select"]),
                "values": z.array(z.nullable(z.string())),
            }))),
        })),
        "pagination": z.object({
            "active": z.boolean(),
            "pageSize": z.number(),
            "availableSizes": z.array(z.number()),
            "style": z.enum(["standard", "simple"]),
            "description": z.optional(z.object({
                "active": z.boolean(),
                "innerHTML": z.optional(z.string()),
            })),
        }),
    }),
});

// Validated configuration, with default values applied
export type ConfigSchema = z.infer<typeof configSchema>;

// Configuration provided by the user, where properties with default values are optional
export type ConfigInputSchema = z.input<typeof configSchema>;
