"use client";

import { useMemo, useState } from "react";
import {
    FieldDefinition,
    ResourceKey,
    ResourceItem,
    initialData,
    initialForms,
    resourceMap,
} from "../data/resources";

const getNextId = (items: ResourceItem[]) =>
    items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

const formatValue = (value: string | number) =>
    typeof value === "number" ? value.toLocaleString("fr-FR") : value;

type ResourcePageProps = {
    resourceKey: ResourceKey;
};

const buildFormState = (fields: FieldDefinition[], item?: ResourceItem) => {
    const values: Record<string, string> = {};
    fields.forEach((field) => {
        values[field.key] = item ? String(item[field.key] ?? "") : "";
    });
    return values;
};

export default function ResourcePage({ resourceKey }: ResourcePageProps) {
    const resource = resourceMap[resourceKey];
    const [items, setItems] = useState<ResourceItem[]>(initialData[resourceKey]);
    const [formValues, setFormValues] = useState<Record<string, string>>(
        initialForms[resourceKey]
    );
    const [activeItemId, setActiveItemId] = useState<number | null>(null);
    const [panelValues, setPanelValues] = useState<Record<string, string>>(
        buildFormState(resource.fields)
    );

    const itemCount = items.length;
    const badgeKey = resource.badgeKey;

    const mainFields = useMemo(() => resource.fields.slice(0, 2), [resource.fields]);

    const handleAdd = () => {
        const newItem: ResourceItem = { id: getNextId(items) };
        resource.fields.forEach((field) => {
            newItem[field.key] = formValues[field.key] || "";
        });
        setItems((prev) => [newItem, ...prev]);
    };

    const handleDelete = (itemId: number) => {
        if (!window.confirm("Supprimer cet élément ?")) return;
        setItems((prev) => prev.filter((item) => item.id !== itemId));
    };

    const openPanel = (itemId: number) => {
        const item = items.find((entry) => entry.id === itemId);
        if (!item) return;
        setActiveItemId(itemId);
        setPanelValues(buildFormState(resource.fields, item));
    };

    const handlePanelSave = () => {
        if (!activeItemId) return;
        setItems((prev) =>
            prev.map((item) =>
                item.id === activeItemId
                    ? {
                        ...item,
                        ...panelValues,
                    }
                    : item
            )
        );
    };

    const handleNew = () => {
        setActiveItemId(null);
        setPanelValues(initialForms[resourceKey]);
    };

    const activeItem = activeItemId
        ? items.find((entry) => entry.id === activeItemId) ?? null
        : null;

    return (
        <div className="resource-page">
            <div className="resource-card">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-primary">{resource.title}</h1>
                        <p className="text-sm text-muted">{resource.description}</p>
                    </div>
                    <div className="text-xs text-muted">{itemCount} éléments</div>
                </div>

                <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="list-item">
                                <div>
                                    <p className="text-base font-semibold text-primary">
                                        {formatValue(item[mainFields[0].key])}
                                    </p>
                                    <p className="text-xs text-muted">
                                        {mainFields[1] ? formatValue(item[mainFields[1].key]) : ""}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    {badgeKey && item[badgeKey] ? (
                                        <span className="badge">{item[badgeKey]}</span>
                                    ) : null}
                                    <button onClick={() => openPanel(item.id)} className="secondary-button">
                                        Détails
                                    </button>
                                    <button onClick={() => handleDelete(item.id)} className="ghost-button">
                                        Supprimer
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="form-card">
                            <p className="text-sm font-semibold text-primary">Ajouter un élément</p>
                            <div className="mt-4 grid gap-3">
                                {resource.fields.map((field) => (
                                    <label key={field.key} className="flex flex-col gap-1 text-xs text-muted">
                                        {field.label}
                                        <input
                                            type={field.type || "text"}
                                            value={formValues[field.key] || ""}
                                            onChange={(event) =>
                                                setFormValues((prev) => ({
                                                    ...prev,
                                                    [field.key]: event.target.value,
                                                }))
                                            }
                                            placeholder={field.placeholder}
                                            className="input"
                                        />
                                    </label>
                                ))}
                            </div>
                            <button onClick={handleAdd} className="primary-button mt-4 w-full">
                                Ajouter
                            </button>
                        </div>

                        <div className="details-panel">
                            <div className="details-panel-header">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted">Détails</p>
                                    <h2 className="text-lg font-semibold text-primary">{resource.title}</h2>
                                </div>
                                <button onClick={handleNew} className="secondary-button">
                                    Nouveau
                                </button>
                            </div>

                            {activeItem ? (
                                <div className="details-summary">
                                    <div>
                                        <p className="text-base font-semibold text-primary">
                                            {formatValue(activeItem[mainFields[0].key])}
                                        </p>
                                        <p className="text-xs text-muted">
                                            {mainFields[1] ? formatValue(activeItem[mainFields[1].key]) : ""}
                                        </p>
                                    </div>
                                    {badgeKey && activeItem[badgeKey] ? (
                                        <span className="badge">{activeItem[badgeKey]}</span>
                                    ) : null}
                                </div>
                            ) : (
                                <div className="details-empty">
                                    <p className="text-sm font-semibold text-primary">
                                        Sélectionnez un élément
                                    </p>
                                    <p className="text-xs text-muted">
                                        Cliquez sur “Détails” dans la liste pour éditer.
                                    </p>
                                </div>
                            )}

                            <div className="details-panel-body">
                                {resource.fields.map((field) => (
                                    <label key={field.key} className="flex flex-col gap-1 text-xs text-muted">
                                        {field.label}
                                        {resourceKey === "devis" && field.key === "statut" ? (
                                            <select
                                                value={panelValues[field.key] || ""}
                                                onChange={(event) =>
                                                    setPanelValues((prev) => ({
                                                        ...prev,
                                                        [field.key]: event.target.value,
                                                    }))
                                                }
                                                className="input"
                                            >
                                                <option value="EN_ATTENTE">EN_ATTENTE</option>
                                                <option value="BROUILLON">BROUILLON</option>
                                                <option value="ACCEPTE">ACCEPTE</option>
                                            </select>
                                        ) : (
                                            <input
                                                type={field.type || "text"}
                                                value={panelValues[field.key] || ""}
                                                onChange={(event) =>
                                                    setPanelValues((prev) => ({
                                                        ...prev,
                                                        [field.key]: event.target.value,
                                                    }))
                                                }
                                                className="input"
                                            />
                                        )}
                                    </label>
                                ))}
                            </div>

                            <div className="details-panel-footer">
                                <button
                                    onClick={() => setActiveItemId(null)}
                                    className="ghost-button"
                                >
                                    Fermer
                                </button>
                                <button onClick={handlePanelSave} className="primary-button">
                                    Enregistrer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
