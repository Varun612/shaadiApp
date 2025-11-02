import React from 'react'
import { Breadcrumb } from 'react-bootstrap'
import { Link } from 'react-router-dom'

interface BreadcrumbItem {
	label: string
	path: string
}

interface BreadcrumbProps {
	items: BreadcrumbItem[]
}

const Breadcrumbs: React.FC<BreadcrumbProps> = ({ items }) => {
	return (
			<Breadcrumb className="my-3">
			{items.map((item, index) => (
				<Breadcrumb.Item 
					key={index} 
					linkAs={Link} 
					linkProps={{ to: item.path }}
					active={index === items.length - 1} //last item will be active
				
				>
					{item.label}
				</Breadcrumb.Item>
				))}
		</Breadcrumb>
		)
}

export default Breadcrumbs