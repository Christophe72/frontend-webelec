import Link from "next/link";
import { resources, resourceRoutes } from "../data/resources";

export default function DashboardHome() {
    return (
        <div className="dashboard-home">
            <div className="resource-card">
                <h2 className="text-xl font-semibold text-primary">Menu du dashboard</h2>
                <p className="text-sm text-muted">
                    Choisissez une ressource pour gérer ses éléments en mémoire.
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {resources.map((resource) => (
                        <Link
                            key={resource.key}
                            href={`/dashboard/${resourceRoutes[resource.key]}`}
                            className="menu-card"
                        >
                            <div>
                                <h3 className="text-lg font-semibold text-primary">{resource.title}</h3>
                                <p className="text-sm text-muted">{resource.description}</p>
                            </div>
                            <span className="menu-card-action">Ouvrir →</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
